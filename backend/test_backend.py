#!/usr/bin/env python3
"""
Test script to verify the backend API is working properly
"""
import requests
import json

BASE_URL = "http://127.0.0.1:8001"

def test_health_check():
    """Test the health check endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            print("✓ Health check passed:", response.json())
            return True
        else:
            print("✗ Health check failed:", response.status_code, response.text)
            return False
    except Exception as e:
        print("✗ Health check error:", str(e))
        return False

def test_root_endpoint():
    """Test the root endpoint"""
    try:
        response = requests.get(f"{BASE_URL}/")
        if response.status_code == 200:
            print("✓ Root endpoint passed:", response.json())
            return True
        else:
            print("✗ Root endpoint failed:", response.status_code, response.text)
            return False
    except Exception as e:
        print("✗ Root endpoint error:", str(e))
        return False

if __name__ == "__main__":
    print("Testing backend API...")
    print("="*50)

    success = True
    success &= test_health_check()
    success &= test_root_endpoint()

    print("="*50)
    if success:
        print("✓ All backend tests passed!")
        print("Backend is running on http://127.0.0.1:8001")
    else:
        print("✗ Some tests failed!")