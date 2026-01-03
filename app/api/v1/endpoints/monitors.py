"""
API endpoints for monitors
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database.session import get_db
from app.database.models.monitor import Monitor
from app.services.monitor_service import MonitorService
from app.schemas.monitor import MonitorCreate, MonitorResponse

router = APIRouter()

@router.get("/monitors", response_model=List[MonitorResponse])
async def get_monitors(db: Session = Depends(get_db)):
    """Get all monitors"""
    return db.query(Monitor).all()

@router.post("/monitors", response_model=MonitorResponse)
async def create_monitor(
    monitor: MonitorCreate,
    db: Session = Depends(get_db)
):
    """Create a new monitor"""
    db_monitor = Monitor(**monitor.dict())
    db.add(db_monitor)
    db.commit()
    db.refresh(db_monitor)
    return db_monitor

@router.get("/monitors/{monitor_id}/check")
async def check_monitor(
    monitor_id: int,
    db: Session = Depends(get_db)
):
    """Check a specific monitor"""
    monitor = db.query(Monitor).filter(Monitor.id == monitor_id).first()
    if not monitor:
        raise HTTPException(status_code=404, detail="Monitor not found")
    
    service = MonitorService(db)
    result = service.check_monitor(monitor)
    return result

@router.get("/monitors/check-all")
async def check_all_monitors(db: Session = Depends(get_db)):
    """Check all monitors"""
    service = MonitorService(db)
    results = service.check_all_monitors()
    return {"results": results, "total": len(results)}

@router.get("/monitors/{monitor_id}/history")
async def get_monitor_history(
    monitor_id: int,
    db: Session = Depends(get_db)
):
    """Get monitoring history for a monitor"""
    # This would query a separate history/audit table
    return {"monitor_id": monitor_id, "history": []}