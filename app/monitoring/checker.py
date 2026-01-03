"""
Core monitoring logic
"""
import requests
import time
import psutil
import whois
from datetime import datetime, timedelta
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class WebsiteChecker:
    """Monitor website uptime and performance"""
    
    @staticmethod
    def check_website(url: str, timeout: int = 10) -> Dict[str, Any]:
        """Check website status and performance"""
        try:
            start_time = time.time()
            response = requests.get(url, timeout=timeout)
            response_time = time.time() - start_time
            
            return {
                "status": "up" if response.status_code < 400 else "down",
                "status_code": response.status_code,
                "response_time": response_time,
                "timestamp": datetime.now(),
                "content_length": len(response.content)
            }
        except Exception as e:
            logger.error(f"Error checking {url}: {str(e)}")
            return {
                "status": "down",
                "status_code": 0,
                "response_time": 0,
                "timestamp": datetime.now(),
                "error": str(e)
            }

class DomainChecker:
    """Check domain expiry and registration details"""
    
    @staticmethod
    def check_domain(domain: str) -> Dict[str, Any]:
        """Get domain registration details"""
        try:
            domain_info = whois.whois(domain)
            
            expiry_date = domain_info.expiration_date
            if isinstance(expiry_date, list):
                expiry_date = expiry_date[0]
            
            days_until_expiry = None
            if expiry_date:
                days_until_expiry = (expiry_date - datetime.now()).days
            
            return {
                "domain": domain,
                "registrar": domain_info.registrar,
                "creation_date": domain_info.creation_date,
                "expiry_date": expiry_date,
                "days_until_expiry": days_until_expiry,
                "status": "active" if days_until_expiry and days_until_expiry > 0 else "expired",
                "last_updated": datetime.now()
            }
        except Exception as e:
            logger.error(f"Error checking domain {domain}: {str(e)}")
            return {
                "domain": domain,
                "error": str(e),
                "status": "unknown"
            }

class SystemChecker:
    """Monitor system resources"""
    
    @staticmethod
    def get_system_metrics() -> Dict[str, Any]:
        """Collect system performance metrics"""
        return {
            "timestamp": datetime.now(),
            "cpu_percent": psutil.cpu_percent(interval=1),
            "memory_percent": psutil.virtual_memory().percent,
            "disk_percent": psutil.disk_usage('/').percent,
            "network_bytes_sent": psutil.net_io_counters().bytes_sent,
            "network_bytes_recv": psutil.net_io_counters().bytes_recv,
            "process_count": len(psutil.pids())
        }