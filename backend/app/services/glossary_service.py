from sqlalchemy.orm import Session

from app.repositories.glossary_repository import GlossaryRepository


class GlossaryService:
    @staticmethod
    def list_glossary(db: Session, page: int, limit: int, search: str | None = None, category: str | None = None):
        return GlossaryRepository.list_items(db, page=page, limit=limit, search=search, category=category)

    @staticmethod
    def get_glossary(db: Session, glossary_id: int):
        glossary = GlossaryRepository.get_by_id(db, glossary_id)
        if not glossary:
            raise ValueError('Glossary item not found')
        return glossary

    @staticmethod
    def create_glossary(db: Session, term: str, definition: str, image: str, price: float, category: str | None, created_by: int | None):
        return GlossaryRepository.create_item(db, term=term, definition=definition, image=image, price=price, category=category, created_by=created_by)

    @staticmethod
    def update_glossary(db: Session, glossary_id: int, **updates):
        glossary = GlossaryRepository.get_by_id(db, glossary_id)
        if not glossary:
            raise ValueError('Glossary item not found')
        return GlossaryRepository.update_item(db, glossary, **updates)

    @staticmethod
    def delete_glossary(db: Session, glossary_id: int):
        glossary = GlossaryRepository.get_by_id(db, glossary_id)
        if not glossary:
            raise ValueError('Glossary item not found')
        GlossaryRepository.delete_item(db, glossary)
