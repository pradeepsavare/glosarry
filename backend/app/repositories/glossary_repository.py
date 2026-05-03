from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Glossary


class GlossaryRepository:
    @staticmethod
    def get_by_id(db: Session, glossary_id: int) -> Glossary | None:
        return db.scalar(select(Glossary).where(Glossary.id == glossary_id))

    @staticmethod
    def list_items(db: Session, page: int = 1, limit: int = 20, search: str | None = None, category: str | None = None) -> tuple[list[Glossary], int]:
        query = select(Glossary)
        if search:
            search_term = f'%{search.lower()}%'
            query = query.where(Glossary.term.ilike(search_term) | Glossary.definition.ilike(search_term))
        if category:
            query = query.where(Glossary.category == category)

        total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
        items = db.scalars(query.offset((page - 1) * limit).limit(limit)).all()
        return items, total

    @staticmethod
    def create_item(db: Session, term: str, definition: str, image: str, price: float, category: str | None, created_by: int | None) -> Glossary:
        glossary = Glossary(term=term, definition=definition, image=image, price=price, category=category, created_by=created_by)
        db.add(glossary)
        db.commit()
        db.refresh(glossary)
        return glossary

    @staticmethod
    def update_item(db: Session, glossary: Glossary, **updates) -> Glossary:
        for attr, value in updates.items():
            if value is not None and hasattr(glossary, attr):
                setattr(glossary, attr, value)
        db.commit()
        db.refresh(glossary)
        return glossary

    @staticmethod
    def delete_item(db: Session, glossary: Glossary) -> None:
        db.delete(glossary)
        db.commit()
