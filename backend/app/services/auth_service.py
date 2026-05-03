from datetime import datetime

from sqlalchemy.orm import Session

from app.core.hashing import hash_password, verify_password
from app.repositories.user_repository import RoleRepository, UserRepository
from app.utils.constants import RoleEnum


class AuthService:
    @staticmethod
    def register_user(db: Session, name: str, email: str, password: str, role: str | None = None):
        role_name = (role or RoleEnum.USER).upper()
        RoleRepository.ensure_roles(db)
        password_hash = hash_password(password)
        return UserRepository.create_user(db, name=name, email=email, password_hash=password_hash, role_name=role_name)

    @staticmethod
    def authenticate_user(db: Session, email: str, password: str):
        user = UserRepository.get_by_email(db, email)
        if not user or not verify_password(password, user.password_hash):
            return None
        return user

    @staticmethod
    def ensure_default_admin(db: Session, email: str = 'admin@glossary.local', password: str = 'Admin123!'):
        RoleRepository.ensure_roles(db)
        admin_role = RoleRepository.get_by_name(db, RoleEnum.ADMIN)
        existing = UserRepository.get_by_email(db, email)
        if existing:
            return existing
        return UserRepository.create_user(db, name='Administrator', email=email, password_hash=hash_password(password), role_name=RoleEnum.ADMIN)
