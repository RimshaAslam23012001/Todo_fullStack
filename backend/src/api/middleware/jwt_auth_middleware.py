from fastapi import Request, HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from src.utils.jwt_utils import verify_token, decode_user_id_from_token
from src.config.database import get_session
from src.utils.session_utils import is_session_valid
from sqlmodel import Session
from typing import Optional

security = HTTPBearer()

async def jwt_auth_middleware(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db_session: Session = Depends(get_session)
) -> str:
    """
    JWT authentication middleware to verify tokens and extract user identity.

    Args:
        request: HTTP request object
        credentials: HTTP authorization credentials containing the JWT token
        db_session: Database session for checking session validity

    Returns:
        User ID string if token is valid and session is active

    Raises:
        HTTPException: If token is invalid, expired, missing, or session is invalid
    """
    token = credentials.credentials

    # Verify the token and extract payload
    payload = verify_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Extract user ID from token
    user_id = decode_user_id_from_token(token)

    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Additionally check if the session is valid
    if not is_session_valid(db_session, user_id, token):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session is invalid or has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id

# Alternative dependency that returns the full payload
async def jwt_payload_middleware(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db_session: Session = Depends(get_session)
) -> dict:
    """
    JWT authentication middleware that returns the full token payload.

    Args:
        request: HTTP request object
        credentials: HTTP authorization credentials containing the JWT token
        db_session: Database session for checking session validity

    Returns:
        Token payload dictionary if token is valid and session is active

    Raises:
        HTTPException: If token is invalid, expired, missing, or session is invalid
    """
    token = credentials.credentials

    # Verify the token and extract payload
    payload = verify_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # Additionally check if the session is valid
    user_id = decode_user_id_from_token(token)
    if user_id and not is_session_valid(db_session, user_id, token):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session is invalid or has expired",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return payload