"""
Service layer for monitoring operations
"""
from typing import List, Optional
from sqlalchemy.orm import Session
from app.database.models.monitor import Monitor
from app.monitoring.checker import WebsiteChecker, DomainChecker, SystemChecker
from app.monitoring.anomaly_ml import MLAnomalyDetector
from app.monitoring.notifier import EmailNotifier
import logging

logger = logging.getLogger(__name__)

class MonitorService:
    """Service for managing monitoring operations"""
    
    def __init__(self, db: Session):
        self.db = db
        self.website_checker = WebsiteChecker()
        self.domain_checker = DomainChecker()
        self.system_checker = SystemChecker()
        self.anomaly_detector = MLAnomalyDetector()
        self.notifier = EmailNotifier()
    
    def check_all_monitors(self):
        """Check all registered monitors"""
        monitors = self.db.query(Monitor).filter(Monitor.status != "paused").all()
        
        results = []
        for monitor in monitors:
            result = self.check_monitor(monitor)
            results.append(result)
            
            # Check for anomalies
            if result.get('status') == 'down' or result.get('response_time', 0) > 5:
                self.trigger_alert(monitor, result)
        
        return results
    
    def check_monitor(self, monitor: Monitor) -> dict:
        """Check a specific monitor"""
        try:
            if monitor.type == "website":
                result = self.website_checker.check_website(monitor.target_url)
                
                # Update monitor status
                monitor.status = result["status"]
                monitor.response_time = result["response_time"]
                monitor.status_code = result["status_code"]
                monitor.last_check = datetime.now()
                
            elif monitor.type == "domain":
                result = self.domain_checker.check_domain(monitor.target_url)
                
                monitor.domain_expiry = result.get("expiry_date")
                monitor.status = result.get("status", "unknown")
                monitor.last_check = datetime.now()
                
            elif monitor.type == "system":
                result = self.system_checker.get_system_metrics()
                monitor.system_metrics = result
                monitor.last_check = datetime.now()
                monitor.status = "active"
            
            self.db.commit()
            
            # Add ML anomaly detection for website monitoring
            if monitor.type == "website" and "response_time" in result:
                anomaly_result = self.anomaly_detector.predict({
                    "response_time": result["response_time"],
                    "status_code": result["status_code"],
                    "content_length": result.get("content_length", 0)
                })
                
                if anomaly_result.get("is_anomaly"):
                    result["anomaly_detected"] = True
                    result["anomaly_confidence"] = anomaly_result["confidence"]
            
            return {"monitor_id": monitor.id, "name": monitor.name, **result}
            
        except Exception as e:
            logger.error(f"Error checking monitor {monitor.id}: {str(e)}")
            return {"monitor_id": monitor.id, "error": str(e), "status": "error"}
    
    def trigger_alert(self, monitor: Monitor, check_result: dict):
        """Trigger alert for abnormal conditions"""
        alert_data = {
            "monitor_name": monitor.name,
            "target": monitor.target_url,
            "type": monitor.type,
            "status": check_result.get("status"),
            "response_time": check_result.get("response_time"),
            "error": check_result.get("error"),
            "timestamp": datetime.now(),
            "anomaly_detected": check_result.get("anomaly_detected", False)
        }
        
        # Send email alert if enabled
        if monitor.email_notifications:
            self.notifier.send_alert(
                subject=f"Alert: {monitor.name} - {check_result.get('status', 'unknown')}",
                alert_data=alert_data
            )
        
        logger.warning(f"Alert triggered for {monitor.name}: {alert_data}")
        return alert_data