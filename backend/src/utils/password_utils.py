from passlib.context import CryptContext

# Create password hashing context using argon2 which doesn't have the 72-char limit of bcrypt
pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def hash_password(password: str) -> str:
    """
    Hash a plaintext password using bcrypt.

    Args:
        password: Plaintext password string

    Returns:
        Hashed password string
    """
    # Bcrypt has a 72-byte password length limit
    # Truncate the password if it exceeds this limit
    password_bytes = password.encode('utf-8')
    if len(password_bytes) > 72:
        password_bytes = password_bytes[:72]
        # Ensure we don't cut multibyte characters in half
        password = password_bytes.decode('utf-8', errors='ignore')
    else:
        password = password_bytes.decode('utf-8')

    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plaintext password against a hashed password.

    Args:
        plain_password: Plaintext password to verify
        hashed_password: Previously hashed password to compare against

    Returns:
        Boolean indicating if passwords match
    """
    return pwd_context.verify(plain_password, hashed_password)