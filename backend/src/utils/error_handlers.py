from fastapi import HTTPException, status
from typing import Optional

class TaskErrorHandlers:
    """
    Utility class for handling various task-related errors with appropriate HTTP status codes.
    """

    @staticmethod
    def handle_authentication_error(detail: str = "Not authenticated") -> HTTPException:
        """Handle authentication errors with 401 status code."""
        return HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=detail,
            headers={"WWW-Authenticate": "Bearer"},
        )

    @staticmethod
    def handle_authorization_error(detail: str = "Access denied") -> HTTPException:
        """Handle authorization errors with 403 status code."""
        return HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=detail
        )

    @staticmethod
    def handle_not_found_error(detail: str = "Resource not found") -> HTTPException:
        """Handle not found errors with 404 status code."""
        return HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=detail
        )

    @staticmethod
    def handle_validation_error(detail: str = "Validation error") -> HTTPException:
        """Handle validation errors with 422 status code."""
        return HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail=detail
        )

    @staticmethod
    def handle_bad_request_error(detail: str = "Bad request") -> HTTPException:
        """Handle bad request errors with 400 status code."""
        return HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=detail
        )

# Global instance
error_handlers = TaskErrorHandlers()