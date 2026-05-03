from passlib.context import CryptContext

pwd_context = CryptContext(schemes=['bcrypt'], deprecated='auto')

# bcrypt limit is 72 bytes, truncate to be safe
MAX_PASSWORD_LENGTH = 72


def hash_password(password: str) -> str:
    """Hash password, truncating to 72 bytes for bcrypt compatibility."""
    return pwd_context.hash(password[:MAX_PASSWORD_LENGTH])


def verify_password(password: str, password_hash: str) -> bool:
    """Verify password against hash, truncating to 72 bytes for bcrypt compatibility."""
    return pwd_context.verify(password[:MAX_PASSWORD_LENGTH], password_hash)
