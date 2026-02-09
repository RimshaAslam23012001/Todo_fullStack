import logging
from datetime import datetime
from typing import Optional

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class TaskLoggingUtils:
    """
    Utility class for logging task operations and authentication events.
    """

    @staticmethod
    def log_task_creation(user_id: str, task_id: str, title: str):
        """Log task creation event."""
        logger.info(f"Task created - User: {user_id}, Task ID: {task_id}, Title: {title}")

    @staticmethod
    def log_task_retrieval(user_id: str, task_id: Optional[str] = None):
        """Log task retrieval event."""
        if task_id:
            logger.info(f"Task retrieved - User: {user_id}, Task ID: {task_id}")
        else:
            logger.info(f"All tasks retrieved - User: {user_id}")

    @staticmethod
    def log_task_update(user_id: str, task_id: str, title: str):
        """Log task update event."""
        logger.info(f"Task updated - User: {user_id}, Task ID: {task_id}, New Title: {title}")

    @staticmethod
    def log_task_deletion(user_id: str, task_id: str):
        """Log task deletion event."""
        logger.info(f"Task deleted - User: {user_id}, Task ID: {task_id}")

    @staticmethod
    def log_task_completion_toggle(user_id: str, task_id: str, completed_status: bool):
        """Log task completion toggle event."""
        status_text = "completed" if completed_status else "marked incomplete"
        logger.info(f"Task {status_text} - User: {user_id}, Task ID: {task_id}")

    @staticmethod
    def log_authentication_event(user_id: str, event_type: str, success: bool, ip_address: Optional[str] = None):
        """Log authentication-related events."""
        status = "SUCCESS" if success else "FAILED"
        logger.info(f"Auth {event_type} {status} - User: {user_id}, IP: {ip_address}")

    @staticmethod
    def log_authorization_failure(user_id: str, requested_user_id: str, endpoint: str, ip_address: Optional[str] = None):
        """Log authorization failures."""
        logger.warning(f"Authorization failed - User: {user_id}, Requested User: {requested_user_id}, Endpoint: {endpoint}, IP: {ip_address}")

    @staticmethod
    def log_error(error_type: str, error_message: str, user_id: Optional[str] = None, endpoint: Optional[str] = None):
        """Log error events."""
        logger.error(f"Error [{error_type}] - Message: {error_message}, User: {user_id}, Endpoint: {endpoint}")

# Global instance
logging_utils = TaskLoggingUtils()