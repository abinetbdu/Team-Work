from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timedelta
from app.database.session import get_db
from app.schemas.monitor import IncidentResponse, NotificationLogResponse
from app.models.monitor import Incident, NotificationLog, WebsiteMonitor
from app.models.user import User
from app.core.security import oauth2_scheme

router = APIRouter()

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    # Simplified user authentication
    # In production, use proper JWT validation
    from app.core.security import verify_token
    user_id = verify_token(token)
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return user

@router.get("/incidents", response_model=List[IncidentResponse])
async def get_incidents(
    monitor_id: Optional[int] = None,
    severity: Optional[str] = None,
    resolved: Optional[bool] = None,
    days: int = 30,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Incident).join(WebsiteMonitor).filter(
        WebsiteMonitor.user_id == current_user.id
    )
    
    if monitor_id:
        query = query.filter(Incident.monitor_id == monitor_id)
    
    if severity:
        query = query.filter(Incident.severity == severity)
    
    if resolved is not None:
        query = query.filter(Incident.resolved == resolved)
    
    time_threshold = datetime.utcnow() - timedelta(days=days)
    query = query.filter(Incident.detection_time >= time_threshold)
    
    incidents = query.order_by(Incident.detection_time.desc()).all()
    return incidents

@router.get("/incidents/{incident_id}", response_model=IncidentResponse)
async def get_incident(
    incident_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    incident = db.query(Incident).join(WebsiteMonitor).filter(
        Incident.id == incident_id,
        WebsiteMonitor.user_id == current_user.id
    ).first()
    
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    return incident

@router.put("/incidents/{incident_id}/resolve")
async def resolve_incident(
    incident_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    incident = db.query(Incident).join(WebsiteMonitor).filter(
        Incident.id == incident_id,
        WebsiteMonitor.user_id == current_user.id
    ).first()
    
    if not incident:
        raise HTTPException(status_code=404, detail="Incident not found")
    
    incident.resolved = True
    incident.resolution_time = datetime.utcnow()
    
    db.commit()
    return {"message": "Incident resolved successfully"}

@router.get("/notifications", response_model=List[NotificationLogResponse])
async def get_notifications(
    incident_id: Optional[int] = None,
    days: int = 7,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(NotificationLog).join(Incident).join(WebsiteMonitor).filter(
        WebsiteMonitor.user_id == current_user.id
    )
    
    if incident_id:
        query = query.filter(NotificationLog.incident_id == incident_id)
    
    time_threshold = datetime.utcnow() - timedelta(days=days)
    query = query.filter(NotificationLog.sent_at >= time_threshold)
    
    notifications = query.order_by(NotificationLog.sent_at.desc()).all()
    return notifications

@router.get("/reports/weekly")
async def get_weekly_report(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    from app.monitoring.metrics import MonitoringMetrics
    report = MonitoringMetrics.generate_weekly_report(db, current_user.id)
    return report

@router.get("/sla/compliance")
async def get_sla_compliance(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    from app.monitoring.metrics import MonitoringMetrics
    
    # Get all incidents for user
    incidents = db.query(Incident).join(WebsiteMonitor).filter(
        WebsiteMonitor.user_id == current_user.id,
        Incident.resolved == True
    ).all()
    
    sla_compliant = 0
    total_resolved = len(incidents)
    
    for incident in incidents:
        if MonitoringMetrics.check_sla_compliance(db, incident.id):
            sla_compliant += 1
    
    compliance_rate = (sla_compliant / total_resolved * 100) if total_resolved > 0 else 100
    
    return {
        "total_incidents": total_resolved,
        "sla_compliant": sla_compliant,
        "sla_violations": total_resolved - sla_compliant,
        "compliance_rate": compliance_rate,
        "sla_threshold_minutes": 30  # Default SLA
    }