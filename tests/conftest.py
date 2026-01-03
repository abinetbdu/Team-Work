import re
from typing import Optional, Tuple
from urllib.parse import urlparse
import dns.resolver
import ipaddress

class ValidationError(Exception):
    pass

def validate_email(email: str) -> bool:
    """Validate email format"""
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))

def validate_website_url(url: str) -> Tuple[bool, Optional[str]]:
    """Validate website URL"""
    if not url:
        return False, "URL cannot be empty"
    
    # Check URL format
    try:
        parsed = urlparse(url)
        if not parsed.scheme or not parsed.netloc:
            return False, "Invalid URL format"
        
        if parsed.scheme not in ['http', 'https']:
            return False, "URL must start with http:// or https://"
        
        return True, None
    except:
        return False, "Invalid URL"

def validate_monitoring_agreement(duration_days: int, response_time_minutes: int) -> Tuple[bool, Optional[str]]:
    """Validate monitoring agreement parameters"""
    if duration_days < 30 or duration_days > 365:
        return False, "Agreement duration must be between 30 and 365 days"
    
    if response_time_minutes < 5 or response_time_minutes > 60:
        return False, "Response time must be between 5 and 60 minutes"
    
    return True, None

def validate_dns_record(domain: str, record_type: str = 'A') -> bool:
    """Validate DNS record exists"""
    try:
        answers = dns.resolver.resolve(domain, record_type)
        return len(answers) > 0
    except:
        return False

# def validate_ip_range(ip_range: str) -> bool:
#     """Validate IP range/CIDR notation"""
#     try:
#         ipaddress.ip_network(ip_range, strict=False)
#         return True
#     except:
#         return False

def validate_ssl_requirements(requires_ssl: bool, url: str) -> Tuple[bool, Optional[str]]:
    """Validate SSL requirements"""
    if requires_ssl and not url.startswith('https://'):
        return False, "SSL required but URL is not HTTPS"
    return True, None

def validate_monitoring_frequency(minutes: int) -> Tuple[bool, Optional[str]]:
    """Validate monitoring frequency"""
    if minutes < 1:
        return False, "Monitoring frequency must be at least 1 minute"
    if minutes > 60:
        return False, "Monitoring frequency cannot exceed 60 minutes"
    return True, None