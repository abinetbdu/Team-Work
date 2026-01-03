import logging
from typing import List, Dict, Any
from app.monitoring.notifier import NotificationService
from app.core.config import settings

logger = logging.getLogger(__name__)

class ExtendedNotificationService(NotificationService):
    async def send_welcome_email(self, user_email: str, username: str):
        """Send welcome email to new user"""
        try:
            subject = "Welcome to CyberGuard Monitoring System"
            
            html_content = f"""
            <!DOCTYPE html>
            <html>
            <body>
                <h2>Welcome to CyberGuard, {username}!</h2>
                <p>Thank you for registering with our website monitoring service.</p>
                <p>With CyberGuard, you can:</p>
                <ul>
                    <li>Monitor your websites 24/7</li>
                    <li>Get instant notifications when issues occur</li>
                    <li>Track uptime and performance metrics</li>
                    <li>Receive SLA-backed monitoring with 30-minute response guarantee</li>
                </ul>
                <p>Start by adding your first website monitor in your dashboard.</p>
                <p><strong>Need help?</strong> Contact our support team at support@cyberguard.com</p>
            </body>
            </html>
            """
            
            text_content = f"""
            Welcome to CyberGuard, {username}!
            
            Thank you for registering with our website monitoring service.
            
            With CyberGuard, you can:
            - Monitor your websites 24/7
            - Get instant notifications when issues occur
            - Track uptime and performance metrics
            - Receive SLA-backed monitoring with 30-minute response guarantee
            
            Start by adding your first website monitor in your dashboard.
            
            Need help? Contact our support team at support@cyberguard.com
            """
            
            return await self._send_email(
                recipient=user_email,
                subject=subject,
                html_content=html_content,
                text_content=text_content
            )
            
        except Exception as e:
            logger.error(f"Failed to send welcome email: {str(e)}")
            return False
    
    async def send_contract_renewal_reminder(self, user_email: str, monitor_name: str, days_left: int):
        """Send contract renewal reminder"""
        try:
            subject = f"CyberGuard: Contract Renewal Reminder for {monitor_name}"
            
            html_content = f"""
            <!DOCTYPE html>
            <html>
            <body>
                <h2>Contract Renewal Reminder</h2>
                <p>Your monitoring contract for <strong>{monitor_name}</strong> will expire in <strong>{days_left} days</strong>.</p>
                <p>To ensure uninterrupted monitoring service, please renew your contract before it expires.</p>
                <p>Contract details:</p>
                <ul>
                    <li>24/7 website monitoring</li>
                    <li>30-minute incident response SLA</li>
                    <li>Email notifications</li>
                    <li>Performance analytics</li>
                </ul>
                <p>To renew, log in to your CyberGuard dashboard and navigate to the Billing section.</p>
            </body>
            </html>
            """
            
            return await self._send_email(
                recipient=user_email,
                subject=subject,
                html_content=html_content,
                text_content=f"Contract for {monitor_name} expires in {days_left} days. Please renew."
            )
            
        except Exception as e:
            logger.error(f"Failed to send renewal reminder: {str(e)}")
            return False
    
    async def send_weekly_report(self, user_email: str, report_data: Dict[str, Any]):
        """Send weekly monitoring report"""
        try:
            subject = f"CyberGuard Weekly Report - {report_data['period_end'][:10]}"
            
            # Build HTML report
            html_content = f"""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    table {{ border-collapse: collapse; width: 100%; margin-bottom: 20px; }}
                    th, td {{ border: 1px solid #ddd; padding: 8px; text-align: left; }}
                    th {{ background-color: #f2f2f2; }}
                    .good {{ color: green; }}
                    .warning {{ color: orange; }}
                    .critical {{ color: red; }}
                </style>
            </head>
            <body>
                <h2>CyberGuard Weekly Monitoring Report</h2>
                <p>Period: {report_data['period_start'][:10]} to {report_data['period_end'][:10]}</p>
                
                <h3>Summary</h3>
                <p>Total Monitors: {report_data['total_monitors']}</p>
                
                <h3>Monitor Details</h3>
                <table>
                    <tr>
                        <th>Monitor</th>
                        <th>URL</th>
                        <th>Uptime %</th>
                        <th>Avg Response Time</th>
                        <th>Total Checks</th>
                        <th>Incidents</th>
                    </tr>
            """
            
            for monitor in report_data['monitors']:
                uptime_class = "good" if monitor['uptime_percentage'] >= 99 else "warning" if monitor['uptime_percentage'] >= 95 else "critical"
                
                html_content += f"""
                    <tr>
                        <td>{monitor['name']}</td>
                        <td>{monitor['url']}</td>
                        <td class="{uptime_class}">{monitor['uptime_percentage']:.2f}%</td>
                        <td>{monitor['average_response_time_ms']:.0f} ms</td>
                        <td>{monitor['total_checks']}</td>
                        <td>{monitor['incidents']['total_incidents']}</td>
                    </tr>
                """
            
            html_content += """
                </table>
                
                <p><strong>Note:</strong> This is an automated weekly report from CyberGuard Monitoring System.</p>
                <p>Log in to your dashboard for detailed analytics and real-time monitoring.</p>
            </body>
            </html>
            """
            
            return await self._send_email(
                recipient=user_email,
                subject=subject,
                html_content=html_content,
                text_content=f"Weekly monitoring report attached. View online for details."
            )
            
        except Exception as e:
            logger.error(f"Failed to send weekly report: {str(e)}")
            return False