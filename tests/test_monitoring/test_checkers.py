import pytest
import asyncio
from app.monitoring.checker import WebsiteChecker

@pytest.mark.asyncio
async def test_check_website_success():
    checker = WebsiteChecker(timeout=10)
    result = await checker.check_website("https://httpbin.org/status/200")
    
    assert "is_up" in result
    assert "status_code" in result
    assert "response_time" in result
    
    if result["is_up"]:
        assert result["status_code"] == 200

@pytest.mark.asyncio
async def test_check_website_timeout():
    checker = WebsiteChecker(timeout=1)  # Very short timeout
    result = await checker.check_website("http://httpstat.us/200?sleep=3000")
    
    assert result["is_up"] is False
    assert "error_message" in result
    assert "timeout" in result["error_message"].lower()

@pytest.mark.asyncio
async def test_check_website_with_keyword():
    checker = WebsiteChecker()
    result = await checker.check_website(
        "https://httpbin.org/html",
        expected_keyword="Herman Melville"
    )
    
    if result["is_up"]:
        assert "keyword_found" in result