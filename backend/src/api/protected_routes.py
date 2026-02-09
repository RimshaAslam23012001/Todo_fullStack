from fastapi import APIRouter, Depends
from src.api.middleware.jwt_auth_middleware import jwt_auth_middleware
from pydantic import BaseModel

router = APIRouter()

class ProtectedResponse(BaseModel):
    message: str
    user_id: str

@router.get("/protected-route", response_model=ProtectedResponse)
def get_protected_resource(current_user_id: str = Depends(jwt_auth_middleware)):
    """
    Example of a protected route that requires a valid JWT token.

    Args:
        current_user_id: User ID extracted from the JWT token via middleware

    Returns:
        Protected resource data with user ID
    """
    return ProtectedResponse(
        message="Access granted to protected resource",
        user_id=current_user_id
    )

# Additional protected endpoints can be added here
@router.get("/user/profile")
def get_user_profile(current_user_id: str = Depends(jwt_auth_middleware)):
    """
    Get user profile information (example protected endpoint).

    Args:
        current_user_id: User ID extracted from the JWT token via middleware

    Returns:
        User profile information
    """
    return {
        "user_id": current_user_id,
        "profile": "User profile data would go here"
    }