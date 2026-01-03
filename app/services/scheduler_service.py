import asyncio
import logging
from datetime import datetime, timedelta
from typing import Dict, Any
from celery import Celery
from celery.schedules import crontab
from app.core.config import settings
from app.services.monitor_service import MonitorService

logger = logging.getLogger(__name__)

# Celery app for background tasks
celery_app = Celery(
    'cyberguard',
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL
)

# Configure Celery
celery_app.conf.update(
    task_serializer='json',
    accept_content=['json'],
    result_serializer='json',
    timezone='UTC',
    enable_utc=True,
)

class SchedulerService:
    def __init__(self):
        self.monitor_service = MonitorService()
        self.is_running = False
    
    async def start_scheduler(self):
        """Start the monitoring scheduler"""
        if self.is_running:
            return
        
        self.is_running = True
        logger.info("Starting CyberGuard scheduler")
        
        # Schedule periodic tasks
        celery_app.conf.beat_schedule = {
            'check-all-monitors-every-5-minutes': {
                'task': 'app.services.scheduler_service.check_all_monitors_task',
                'schedule': 300.0,  # Every 5 minutes
            },
            'check-sla-violations-every-minute': {
                'task': 'app.services.scheduler_service.check_sla_violations_task',
                'schedule': 60.0,  # Every minute
            },
            'cleanup-old-records-daily': {
                'task': 'app.services.scheduler_service.cleanup_old_records_task',
                'schedule': crontab(hour=2, minute=0),  # Daily at 2 AM
            },
        }
        
        # Start Celery worker
        logger.info("Scheduler started successfully")
    
    async def stop_scheduler(self):
        """Stop the scheduler"""
        self.is_running = False
        logger.info("Stopping CyberGuard scheduler")

@celery_app.task(name='app.services.scheduler_service.check_all_monitors_task')
def check_all_monitors_task():
    """Celery task to check all monitors"""
    monitor_service = MonitorService()
    
    # Run in async context
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    
    try:
        loop.run_until_complete(monitor_service.check_all_active_monitors())
    finally:
        loop.close()
    
    return {"status": "completed", "timestamp": datetime.utcnow().isoformat()}

@celery_app.task(name='app.services.scheduler_service.check_sla_violations_task')
def check_sla_violations_task():
    """Celery task to check SLA violations"""
    monitor_service = MonitorService()
    
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    
    try:
        loop.run_until_complete(monitor_service.check_sla_violations())
    finally:
        loop.close()
    
    return {"status": "sla_checked", "timestamp": datetime.utcnow().isoformat()}

@celery_app.task(name='app.services.scheduler_service.cleanup_old_records_task')
def cleanup_old_records_task():
    """Cleanup old records to maintain database performance"""
    from sqlalchemy.orm import Session
    from sqlalchemy import and_
    from app.database.session import SessionLocal
    from app.models.monitor import MonitoringCheck, Incident, NotificationLog
    
    db = SessionLocal()
    try:
        # Delete checks older than 90 days
        cutoff_date = datetime.utcnow() - timedelta(days=90)
        old_checks = db.query(MonitoringCheck).filter(
            MonitoringCheck.performed_at < cutoff_date
        ).delete(synchronize_session=False)
        
        # Delete resolved incidents older than 180 days
        cutoff_date = datetime.utcnow() - timedelta(days=180)
        old_incidents = db.query(Incident).filter(
            and_(
                Incident.resolved == True,
                Incident.detection_time < cutoff_date
            )
        ).delete(synchronize_session=False)
        
        # Delete notification logs older than 30 days
        cutoff_date = datetime.utcnow() - timedelta(days=30)
        old_notifications = db.query(NotificationLog).filter(
            NotificationLog.sent_at < cutoff_date
        ).delete(synchronize_session=False)
        
        db.commit()
        
        logger.info(f"Cleanup completed: {old_checks} checks, {old_incidents} incidents, {old_notifications} notifications removed")
        
        return {
            "status": "cleanup_completed",
            "checks_removed": old_checks,
            "incidents_removed": old_incidents,
            "notifications_removed": old_notifications
        }
        
    except Exception as e:
        db.rollback()
        logger.error(f"Cleanup failed: {str(e)}")
        raise
    finally:
        db.close()

@celery_app.task(name='app.services.scheduler_service.perform_single_check_task')
def perform_single_check_task(monitor_id: int):
    """Task to perform single monitor check"""
    from sqlalchemy.orm import Session
    from app.database.session import SessionLocal
    from app.models.monitor import WebsiteMonitor
    from app.services.monitor_service import MonitorService
    
    db = SessionLocal()
    try:
        monitor = db.query(WebsiteMonitor).filter(WebsiteMonitor.id == monitor_id).first()
        if not monitor:
            return {"error": "Monitor not found"}
        
        monitor_service = MonitorService()
        
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        
        try:
            loop.run_until_complete(monitor_service.check_single_monitor(monitor, db))
        finally:
            loop.close()
        
        return {"status": "check_completed", "monitor_id": monitor_id}
        
    finally:
        db.close()