"""
Basic test to verify the authentication flow works correctly
This is a high-level integration test to validate the end-to-end functionality
"""

import asyncio
import requests
import pytest
from src.main import app
from src.config.settings import settings

BASE_URL = "http://localhost:8000"

def test_register_new_user():
    """Test user registration flow"""
    # Register a new user
    user_data = {
        "email": "testuser@example.com",
        "password": "SecurePass123!"
    }

    response = requests.post(f"{BASE_URL}/api/auth/register", json=user_data)
    assert response.status_code == 200

    data = response.json()
    assert data["success"] == True
    assert "token" not in data  # Registration shouldn't return token
    assert data["user"]["email"] == user_data["email"]

def test_login_with_registered_user():
    """Test user login flow"""
    # Login with the registered user
    login_data = {
        "email": "testuser@example.com",
        "password": "SecurePass123!"
    }

    response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
    assert response.status_code == 200

    data = response.json()
    assert data["success"] == True
    assert "token" in data
    assert data["user"]["email"] == login_data["email"]

    # Extract token for further tests
    token = data["token"]
    return token

def test_access_protected_route():
    """Test accessing protected route with valid JWT"""
    # First login to get a token
    login_data = {
        "email": "testuser@example.com",
        "password": "SecurePass123!"
    }

    response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
    assert response.status_code == 200

    token = response.json()["token"]

    # Access protected route with token
    headers = {
        "Authorization": f"Bearer {token}"
    }

    response = requests.get(f"{BASE_URL}/api/protected-route", headers=headers)
    assert response.status_code == 200

    data = response.json()
    assert "user_id" in data
    assert data["message"] == "Access granted to protected resource"

def test_access_protected_route_without_token():
    """Test accessing protected route without JWT should fail"""
    response = requests.get(f"{BASE_URL}/api/protected-route")
    assert response.status_code == 401

def test_access_protected_route_with_invalid_token():
    """Test accessing protected route with invalid JWT should fail"""
    headers = {
        "Authorization": "Bearer invalid-token-12345"
    }

    response = requests.get(f"{BASE_URL}/api/protected-route", headers=headers)
    assert response.status_code == 401

if __name__ == "__main__":
    print("Starting authentication flow tests...")

    try:
        test_register_new_user()
        print("✓ User registration test passed")

        test_login_with_registered_user()
        print("✓ User login test passed")

        test_access_protected_route()
        print("✓ Protected route access test passed")

        test_access_protected_route_without_token()
        print("✓ Protected route without token test passed")

        test_access_protected_route_with_invalid_token()
        print("✓ Protected route with invalid token test passed")

        print("\n🎉 All authentication flow tests passed!")

    except Exception as e:
        print(f"\n❌ Test failed with error: {str(e)}")
        raise