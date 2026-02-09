from sqlmodel import Session
from src.models.security_event import SecurityEvent
from datetime import datetime
from typing import Optional

class SecurityService:
    """
    Service class for handling security-related operations including
    logging security events and monitoring for potential threats.
    """

    def log_security_event(
        self,
        session: Session,
        event_type: str,
        user_id: Optional[str] = None,
        ip_address: Optional[str] = None,
        user_agent: Optional[str] = None,
        success: bool = True,
        details: Optional[dict] = None
    ):
        """
        Log a security event to the database.

        Args:
            session: Database session for the operation
            event_type: Type of security event (login, logout, failed_login, etc.)
            user_id: ID of the user associated with the event
            ip_address: IP address of the request
            user_agent: User agent string of the client
            success: Whether the event was successful
            details: Additional details about the event
        """
        security_event = SecurityEvent(
            event_type=event_type,
            user_id=user_id,
            ip_address=ip_address,
            user_agent=user_agent,
            success=success
        )

        session.add(security_event)
        session.commit()

    def get_security_events_by_user(
        self,
        session: Session,
        user_id: str,
        limit: int = 100,
        event_types: Optional[list] = None
    ) -> list:
        """
        Retrieve security events for a specific user.

        Args:
            session: Database session for the operation
            user_id: ID of the user to retrieve events for
            limit: Maximum number of events to return
            event_types: Optional list of event types to filter by

        Returns:
            List of security events for the user
        """
        from sqlmodel import select

        query = select(SecurityEvent).where(SecurityEvent.user_id == user_id)

        if event_types:
            query = query.where(SecurityEvent.event_type.in_(event_types))

        query = query.order_by(SecurityEvent.timestamp.desc()).limit(limit)

        events = session.exec(query).all()
        return events

    def get_recent_failed_attempts(
        self,
        session: Session,
        user_id: str,
        time_window_minutes: int = 15
    ) -> list:
        """
        Get recent failed authentication attempts for a user.

        Args:
            session: Database session for the operation
            user_id: ID of the user
            time_window_minutes: Time window in minutes to check

        Returns:
            List of recent failed authentication attempts
        """
        from sqlmodel import select
        from datetime import timedelta

        cutoff_time = datetime.utcnow() - timedelta(minutes=time_window_minutes)

        query = select(SecurityEvent).where(
            SecurityEvent.user_id == user_id,
            SecurityEvent.success == False,
            SecurityEvent.event_type.contains("login"),  # Covers login_failed, etc.
            SecurityEvent.timestamp > cutoff_time
        ).order_by(SecurityEvent.timestamp.desc())

        events = session.exec(query).all()
        return events

    def is_rate_limited(
        self,
        session: Session,
        user_id: str,
        max_attempts: int = 5,
        time_window_minutes: int = 15
    ) -> bool:
        """
        Check if a user is rate limited based on failed attempts.

        Args:
            session: Database session for the operation
            user_id: ID of the user
            max_attempts: Maximum number of failed attempts allowed
            time_window_minutes: Time window in minutes to check

        Returns:
            Boolean indicating if user is rate limited
        """
        failed_attempts = self.get_recent_failed_attempts(
            session, user_id, time_window_minutes
        )

        return len(failed_attempts) >= max_attempts


# Global instance
security_service = SecurityService()