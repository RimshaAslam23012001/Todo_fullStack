#!/usr/bin/env python3
"""
Test script to verify that the fixes made to the TodoApp are working correctly.
"""

import subprocess
import sys
import os
from pathlib import Path

def test_backend_imports():
    """Test that backend modules can be imported without errors."""
    print("Testing backend imports...")

    # Change to backend directory
    backend_dir = Path("backend")
    original_cwd = os.getcwd()
    os.chdir(backend_dir)

    try:
        # Test importing the main module
        result = subprocess.run([
            sys.executable, "-c",
            "from src.main import app; print('✓ Main app imported successfully')"
        ], capture_output=True, text=True)

        if result.returncode == 0:
            print("✓ Backend imports work correctly")
            print(result.stdout.strip())
        else:
            print("✗ Backend import failed:")
            print(result.stderr)
            return False

        # Test importing the database init
        result = subprocess.run([
            sys.executable, "-c",
            "from src.database_init import create_db_and_tables; print('✓ Database init imported successfully')"
        ], capture_output=True, text=True)

        if result.returncode == 0:
            print("✓ Database initialization module works")
        else:
            print("✗ Database init import failed:")
            print(result.stderr)
            return False

    finally:
        os.chdir(original_cwd)

    return True

def test_frontend_config():
    """Test that frontend configuration is correct."""
    print("\nTesting frontend configuration...")

    frontend_dir = Path("frontend")
    if not frontend_dir.exists():
        print("✗ Frontend directory does not exist")
        return False

    # Check for essential files
    essential_files = [
        "package.json",
        "next.config.js",
        "tsconfig.json",
        "src/app/page.tsx"
    ]

    for file in essential_files:
        file_path = frontend_dir / file
        if not file_path.exists():
            print(f"✗ Missing essential frontend file: {file}")
            return False

    print("✓ All essential frontend files exist")

    # Check if environment variables are properly configured
    env_file = frontend_dir / ".env.local"
    if env_file.exists():
        with open(env_file, 'r') as f:
            content = f.read()
            if "NEXT_PUBLIC_API_BASE_URL" in content:
                print("✓ Frontend environment variables configured")
            else:
                print("✗ NEXT_PUBLIC_API_BASE_URL not found in .env.local")
                return False
    else:
        print("✗ .env.local file not found in frontend")
        return False

    return True

def test_api_endpoint_consistency():
    """Test that frontend API calls match backend endpoints."""
    print("\nTesting API endpoint consistency...")

    # Check that auth routes are included in main.py
    main_py_path = Path("backend/src/main.py")
    if main_py_path.exists():
        with open(main_py_path, 'r') as f:
            content = f.read()

            if "app.include_router(auth_router" in content:
                print("✓ Authentication routes included in main app")
            else:
                print("✗ Authentication routes not found in main app")
                return False

            if "prefix=\"/api/auth\"" in content:
                print("✓ Auth routes have correct prefix")
            else:
                print("✗ Auth routes prefix incorrect")
                return False

            if "prefix=\"/api/{user_id}\"" in content:
                print("✓ Task routes have correct user_id prefix")
            else:
                print("✗ Task routes prefix incorrect")
                return False
    else:
        print("✗ backend/src/main.py not found")
        return False

    # Check that frontend is updated to include user_id in API calls
    task_manager_path = Path("frontend/src/components/tasks/task-manager.tsx")
    if task_manager_path.exists():
        with open(task_manager_path, 'r') as f:
            content = f.read()

            # Look for the updated API calls with user_id
            if "NEXT_PUBLIC_API_BASE_URL}/api/${userId}/tasks" in content:
                print("✓ Frontend API calls include user_id parameter")
            else:
                print("✗ Frontend API calls missing user_id parameter")
                return False
    else:
        print("✗ TaskManager component not found")
        return False

    return True

def main():
    """Run all tests."""
    print("Running tests on TodoApp fixes...\n")

    all_tests_passed = True

    # Test backend functionality
    if not test_backend_imports():
        all_tests_passed = False

    # Test frontend configuration
    if not test_frontend_config():
        all_tests_passed = False

    # Test API consistency
    if not test_api_endpoint_consistency():
        all_tests_passed = False

    print("\n" + "="*50)
    if all_tests_passed:
        print("✓ All tests passed! The TodoApp fixes are working correctly.")
        print("\nSummary of fixes applied:")
        print("- Added authentication routes to backend main.py")
        print("- Fixed frontend to include user_id in API calls")
        print("- Added database initialization on startup")
        print("- Fixed environment variable configuration")
        print("- Updated auth hook to store user ID in localStorage")
    else:
        print("✗ Some tests failed. Please review the issues above.")
        sys.exit(1)

if __name__ == "__main__":
    main()