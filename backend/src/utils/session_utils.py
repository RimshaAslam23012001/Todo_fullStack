from sqlmodel import Session
from datetime import datetime
from typing import Optional
from src.models.auth_session import AuthSession
from src.models.user import User
from src.models.security_event import SecurityEvent

def is_session_valid(session: Session, user_id: str, token: str) -> bool:
    """
    Check if a session is valid by verifying it exists, belongs to the user,
    and has not expired.

    Args:
        session: Database session for transaction
        user_id: ID of the user
        token: JWT token to validate

    Returns:
        Boolean indicating if the session is valid
    """
    # Import here to avoid circular imports
    from src.services.auth_service import auth_service
    return auth_service.validate_session(session, user_id, token)

def cleanup_expired_sessions(session: Session):
    """
    Remove all expired sessions from the database.

    Args:
        session: Database session for transaction
    """
    # Import here to avoid circular imports
    from src.services.auth_service import auth_service
    auth_service.cleanup_expired_sessions(session)

def record_security_event(session: Session, event_type: str, user_id: Optional[str] = None,
                         ip_address: Optional[str] = None, user_agent: Optional[str] = None,
                         success: bool = True):
    """
    Record a security event in the database.

    Args:
        session: Database session for transaction
        event_type: Type of security event (login, logout, failed_attempt, etc.)
        user_id: ID of the user associated with the event
        ip_address: IP address of the request
        user_agent: User agent string of the client
        success: Whether the event was successful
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

def get_active_sessions_count(session: Session, user_id: str) -> int:
    """
    Get the count of active sessions for a user.

    Args:
        session: Database session for transaction
        user_id: ID of the user

    Returns:
        Number of active sessions for the user
    """
    from sqlmodel import select

    active_sessions = session.exec(
        select(AuthSession)
        .where(
            AuthSession.user_id == user_id,
            AuthSession.expires_at > datetime.utcnow()
        )
    ).all()

    return len(active_sessions)