from fastapi import Request, HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from src.utils.jwt_utils import verify_token, decode_user_id_from_token
from typing import Optional

security = HTTPBearer()

async def jwt_auth_middleware(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> str:
    """
    JWT authentication middleware to verify tokens and extract user identity.

    Args:
        request: HTTP request object
        credentials: HTTP authorization credentials containing the JWT token

    Returns:
        User ID string if token is valid

    Raises:
        HTTPException: If token is invalid, expired, or missing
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

    return user_id

# Alternative dependency that returns the full payload
async def jwt_payload_middleware(
    request: Request,
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> dict:
    """
    JWT authentication middleware that returns the full token payload.

    Args:
        request: HTTP request object
        credentials: HTTP authorization credentials containing the JWT token

    Returns:
        Token payload dictionary if token is valid

    Raises:
        HTTPException: If token is invalid, expired, or missing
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

    return payload