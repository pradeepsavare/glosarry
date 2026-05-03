from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.models import Role, User
from app.utils.constants import RoleEnum


class RoleRepository:
    @staticmethod
    def get_by_name(db: Session, name: str) -> Role | None:
        return db.scalar(select(Role).where(Role.name == name))

    @staticmethod
    def create_role(db: Session, name: str, description: str | None = None) -> Role:
        role = Role(name=name, description=description)
        db.add(role)
        db.commit()
        db.refresh(role)
        return role

    @staticmethod
    def ensure_roles(db: Session) -> None:
        for role_name in (RoleEnum.ADMIN, RoleEnum.USER):
            if not RoleRepository.get_by_name(db, role_name):
                RoleRepository.create_role(db, role_name, f'{role_name} role')


class UserRepository:
    @staticmethod
    def get_by_email(db: Session, email: str) -> User | None:
        return db.scalar(select(User).where(User.email == email))

    @staticmethod
    def get_by_id(db: Session, user_id: int) -> User | None:
        return db.scalar(select(User).where(User.id == user_id))

    @staticmethod
    def create_user(db: Session, name: str, email: str, password_hash: str, role_name: str) -> User:
        role = RoleRepository.get_by_name(db, role_name)
        if not role:
            raise ValueError(f'Role {role_name} does not exist')

        user = User(name=name, email=email, password_hash=password_hash, role_relation=role)
        db.add(user)
        try:
            db.commit()
            db.refresh(user)
        except IntegrityError as exc:
            db.rollback()
            raise ValueError('Email already exists') from exc
        return user

    @staticmethod
    def list_users(db: Session, limit: int = 50, offset: int = 0) -> list[User]:
        return db.scalars(select(User).offset(offset).limit(limit)).all()
