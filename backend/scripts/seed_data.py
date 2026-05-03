from app.db.base import Base
from app.db.session import SessionLocal, engine
from app.services.auth_service import AuthService
from app.repositories.glossary_repository import GlossaryRepository
from app.repositories.user_repository import RoleRepository
from app.utils.constants import RoleEnum


def seed() -> None:
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        RoleRepository.ensure_roles(db)
        admin = AuthService.ensure_default_admin(db)
        if not GlossaryRepository.get_by_id(db, 1):
            GlossaryRepository.create_item(db, 'API', 'Application Programming Interface', 99.99, 'Technology', admin.id)
            GlossaryRepository.create_item(db, 'SLA', 'Service Level Agreement', 49.99, 'Business', admin.id)
            GlossaryRepository.create_item(db, 'JWT', 'JSON Web Token', 29.99, 'Security', admin.id)
    finally:
        db.close()


if __name__ == '__main__':
    seed()
