from fastapi import APIRouter, Depends, HTTPException, status, Request
from sqlmodel import Session
from src.services.auth_service import auth_service
from src.services.security_service import security_service
from src.config.database import get_session
from src.models.user import User
from pydantic import BaseModel
from typing import Optional
import re

router = APIRouter()

class RegisterRequest(BaseModel):
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

class AuthResponse(BaseModel):
    success: bool
    message: Optional[str] = None
    token: Optional[str] = None
    user: Optional[dict] = None

class LogoutResponse(BaseModel):
    success: bool
    message: Optional[str] = None

def validate_email(email: str) -> bool:
    """
    Validate email format using a simple regex.

    Args:
        email: Email address to validate

    Returns:
        Boolean indicating if email is valid
    """
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

def validate_password_strength(password: str) -> tuple[bool, Optional[str]]:
    """
    Validate password strength based on minimum requirements.

    Args:
        password: Password to validate

    Returns:
        Tuple of (validity, error_message)
    """
    if len(password) < 8:
        return False, "Password must be at least 8 characters long"

    if not re.search(r'[A-Z]', password):
        return False, "Password must contain at least one uppercase letter"

    if not re.search(r'[a-z]', password):
        return False, "Password must contain at least one lowercase letter"

    if not re.search(r'[0-9]', password):
        return False, "Password must contain at least one digit"

    return True, None

@router.post("/register", response_model=AuthResponse)
def register(request: RegisterRequest, session: Session = Depends(get_session)):
    """
    Register a new user with email and password.

    Args:
        request: Registration request containing email and password
        session: Database session for the operation

    Returns:
        Authentication response with success status and user info
    """
    # Validate input
    if not validate_email(request.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid email format"
        )

    is_valid, error_msg = validate_password_strength(request.password)
    if not is_valid:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=error_msg
        )

    # Attempt to register the user
    user = auth_service.register_user(session, request.email, request.password)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Email already registered"
        )

    # Create response
    response_data = AuthResponse(
        success=True,
        message="User registered successfully",
        user={
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at.isoformat() if user.created_at else None
        }
    )

    return response_data

@router.post("/login", response_model=AuthResponse)
def login(request: LoginRequest,
          session: Session = Depends(get_session),
          request_obj: Request = None):
    """
    Authenticate user with email and password, returning JWT token.

    Args:
        request: Login request containing email and password
        session: Database session for the operation
        request_obj: HTTP request object for IP and user agent

    Returns:
        Authentication response with success status and JWT token
    """
    # Validate input
    if not validate_email(request.email):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid email format"
        )

    # Get user by email to check if user exists
    from sqlmodel import select
    user_record = session.exec(select(User).where(User.email == request.email)).first()
    if not user_record:
        # Log failed attempt even if user doesn't exist
        ip_address = request_obj.client.host if request_obj else None
        user_agent = request_obj.headers.get('user-agent') if request_obj else None

        security_service.log_security_event(
            session=session,
            event_type="login_failed_user_not_found",
            user_id=None,
            ip_address=ip_address,
            user_agent=user_agent,
            success=False
        )

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    # Check if user is rate limited
    if security_service.is_rate_limited(session, user_record.id):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many failed login attempts. Please try again later."
        )

    # Attempt to authenticate the user
    user = auth_service.authenticate_user(session, request.email, request.password)

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials"
        )

    # Generate access token
    token = auth_service.create_access_token_for_user(user.id)

    # Create authentication session
    auth_service.create_auth_session(
        session=session,
        user_id=user.id,
        token=token,
        device_info=request_obj.headers.get('user-agent') if request_obj else None
    )

    # Create response
    response_data = AuthResponse(
        success=True,
        message="Login successful",
        token=token,
        user={
            "id": user.id,
            "email": user.email,
            "created_at": user.created_at.isoformat() if user.created_at else None
        }
    )

    return response_data

@router.post("/logout", response_model=LogoutResponse)
def logout(session: Session = Depends(get_session)):
    """
    Logout user, invalidating the current session.

    Args:
        session: Database session for the operation

    Returns:
        Logout response with success status
    """
    # Note: In a real implementation, you'd get user_id from the authenticated token
    # For now, we'll return a success message
    return LogoutResponse(
        success=True,
        message="Logout successful"
    )