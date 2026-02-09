from typing import Optional
from sqlmodel import Session, select
from src.models.user import User
from src.utils.password_utils import hash_password, verify_password
from src.utils.jwt_utils import create_access_token
from datetime import timedelta, datetime
from src.models.security_event import SecurityEvent
from src.models.auth_session import AuthSession

class AuthService:
    """
    Service class handling authentication operations including user registration,
    login, logout, and session management.
    """

    def register_user(self, session: Session, email: str, password: str) -> Optional[User]:
        """
        Register a new user with email and password.

        Args:
            session: Database session for transaction
            email: User's email address
            password: User's plaintext password

        Returns:
            Created User object if successful, None otherwise
        """
        # Check if user already exists
        existing_user = session.exec(select(User).where(User.email == email)).first()
        if existing_user:
            return None

        # Hash the password
        hashed_password = hash_password(password)

        # Create new user
        user = User(
            email=email,
            password_hash=hashed_password
        )

        session.add(user)
        session.commit()
        session.refresh(user)

        # Log security event
        security_event = SecurityEvent(
            event_type="registration",
            user_id=user.id,
            success=True
        )
        session.add(security_event)
        session.commit()

        return user

    def authenticate_user(self, session: Session, email: str, password: str) -> Optional[User]:
        """
        Authenticate a user with email and password.

        Args:
            session: Database session for transaction
            email: User's email address
            password: User's plaintext password

        Returns:
            Authenticated User object if credentials are valid, None otherwise
        """
        # Find user by email
        user = session.exec(select(User).where(User.email == email)).first()

        # Verify user exists and password is correct
        if not user or not verify_password(password, user.password_hash):
            # Log failed login attempt
            security_event = SecurityEvent(
                event_type="login_failed",
                user_id=user.id if user else None,
                success=False
            )
            session.add(security_event)
            session.commit()

            return None

        # Update last login time and log successful login
        security_event = SecurityEvent(
            event_type="login_success",
            user_id=user.id,
            success=True
        )
        session.add(security_event)
        session.commit()

        return user

    def create_access_token_for_user(self, user_id: str) -> str:
        """
        Create an access token for the authenticated user.

        Args:
            user_id: ID of the authenticated user

        Returns:
            JWT access token string
        """
        data = {"sub": user_id}
        token = create_access_token(
            data=data,
            expires_delta=timedelta(minutes=30)  # Use default from settings
        )
        return token

    def logout_user(self, session: Session, user_id: str, token: str) -> bool:
        """
        Handle user logout, invalidating the current session.

        Args:
            session: Database session for transaction
            user_id: ID of the user logging out
            token: JWT token to invalidate

        Returns:
            Boolean indicating success of logout operation
        """
        # Log the logout event
        security_event = SecurityEvent(
            event_type="logout",
            user_id=user_id,
            success=True
        )
        session.add(security_event)

        # Remove the session if it exists
        existing_session = session.exec(
            select(AuthSession).where(AuthSession.user_id == user_id)
        ).first()

        if existing_session:
            session.delete(existing_session)

        session.commit()
        return True

    def create_auth_session(self, session: Session, user_id: str, token: str, device_info: Optional[str] = None) -> AuthSession:
        """
        Create an authentication session for the user.

        Args:
            session: Database session for transaction
            user_id: ID of the authenticated user
            token: JWT token associated with the session
            device_info: Optional device information

        Returns:
            Created AuthSession object
        """
        auth_session = AuthSession(
            user_id=user_id,
            jwt_token=token,
            expires_at=datetime.utcnow() + timedelta(minutes=30),  # Same duration as JWT
            device_info=device_info
        )

        session.add(auth_session)
        session.commit()
        session.refresh(auth_session)

        return auth_session

    def validate_session(self, session: Session, user_id: str, token: str) -> bool:
        """
        Validate an existing authentication session.

        Args:
            session: Database session for transaction
            user_id: ID of the user
            token: JWT token to validate against

        Returns:
            Boolean indicating if session is valid
        """
        existing_session = session.exec(
            select(AuthSession).where(
                AuthSession.user_id == user_id,
                AuthSession.jwt_token == token,
                AuthSession.expires_at > datetime.utcnow()
            )
        ).first()

        if existing_session:
            # Update last accessed time
            existing_session.last_accessed = datetime.utcnow()
            session.add(existing_session)
            session.commit()
            return True

        return False

    def cleanup_expired_sessions(self, session: Session):
        """
        Remove expired authentication sessions from the database.

        Args:
            session: Database session for transaction
        """
        expired_sessions = session.exec(
            select(AuthSession).where(AuthSession.expires_at < datetime.utcnow())
        ).all()

        for expired_session in expired_sessions:
            session.delete(expired_session)

        session.commit()

# Global instance
auth_service = AuthService()