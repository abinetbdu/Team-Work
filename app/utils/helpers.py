import hashlib
import ipaddress
from urllib.parse import urlparse
from datetime import datetime, timedelta
from typing import Optional, Dict, Any
import json

def generate_monitor_hash(url: str, user_id: int) -> str:
    """Generate unique hash for a monitor"""
    hash_string = f"{url}_{user_id}_{datetime.utcnow().timestamp()}"
    return hashlib.md5(hash_string.encode()).hexdigest()[:12]

def is_valid_url(url: str) -> bool:
    """Validate URL format"""
    try:
        result = urlparse(url)
        return all([result.scheme, result.netloc])
    except:
        return False

def is_valid_ip(ip: str) -> bool:
    """Validate IP address"""
    try:
        ipaddress.ip_address(ip)
        return True
    except ValueError:
        return False

def calculate_uptime_percentage(checks: list) -> float:
    """Calculate uptime percentage from list of checks"""
    if not checks:
        return 0.0
    
    successful_checks = sum(1 for check in checks if check.get('is_up', False))
    return (successful_checks / len(checks)) * 100

def format_response_time(ms: float) -> str:
    """Format response time in human-readable format"""
    if ms < 1000:
        return f"{ms:.0f} ms"
    elif ms < 60000:
        return f"{ms/1000:.1f} s"
    else:
        return f"{ms/60000:.1f} min"

def calculate_sla_compliance(start_time: datetime, end_time: datetime, sla_minutes: int = 30) -> bool:
    """Check if response was within SLA"""
    response_time = (end_time - start_time).total_seconds()
    return response_time <= (sla_minutes * 60)

def generate_incident_id() -> str:
    """Generate unique incident ID"""
    timestamp = datetime.utcnow().strftime("%Y%m%d%H%M%S")
    random_part = hashlib.md5(timestamp.encode()).hexdigest()[:6].upper()
    return f"INC-{timestamp}-{random_part}"

def sanitize_monitor_data(data: Dict[str, Any]) -> Dict[str, Any]:
    """Sanitize monitor data before saving"""
    sanitized = data.copy()
    
    # Remove sensitive fields
    sensitive_fields = ['password', 'token', 'secret', 'key']
    for field in sensitive_fields:
        if field in sanitized:
            sanitized[field] = '***REDACTED***'
    
    return sanitized