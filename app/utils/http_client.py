import httpx
import asyncio
from typing import Optional, Dict, Any
import logging

logger = logging.getLogger(__name__)

class CustomHTTPClient:
    def __init__(self, timeout: int = 30, max_retries: int = 3):
        self.timeout = timeout
        self.max_retries = max_retries
        self.client = None
    
    async def __aenter__(self):
        self.client = httpx.AsyncClient(
            timeout=self.timeout,
            follow_redirects=True,
            limits=httpx.Limits(max_keepalive_connections=10, max_connections=100)
        )
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        if self.client:
            await self.client.aclose()
    
    async def get(self, url: str, headers: Optional[Dict] = None, params: Optional[Dict] = None) -> Dict[str, Any]:
        """Perform GET request with retry logic"""
        for attempt in range(self.max_retries):
            try:
                response = await self.client.get(url, headers=headers, params=params)
                return {
                    'status_code': response.status_code,
                    'headers': dict(response.headers),
                    'content': response.text[:1000],  # First 1000 chars
                    'elapsed': response.elapsed.total_seconds() * 1000
                }
            except (httpx.TimeoutException, httpx.ConnectError) as e:
                if attempt == self.max_retries - 1:
                    raise
                await asyncio.sleep(2 ** attempt)  # Exponential backoff
                logger.warning(f"Retry {attempt + 1}/{self.max_retries} for {url}")
    
    async def post(self, url: str, data: Dict[str, Any], headers: Optional[Dict] = None) -> Dict[str, Any]:
        """Perform POST request"""
        try:
            response = await self.client.post(url, json=data, headers=headers)
            return {
                'status_code': response.status_code,
                'content': response.text
            }
        except Exception as e:
            logger.error(f"POST request failed: {str(e)}")
            raise