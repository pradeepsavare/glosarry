from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin_user, get_db
from app.schemas.schemas import GlossaryCreate, GlossaryOut, GlossaryUpdate, PaginatedGlossaryResponse, PaginationMeta
from app.services.glossary_service import GlossaryService

router = APIRouter(prefix='/api/glossary', tags=['Glossary'])
admin_router = APIRouter(prefix='/api/admin/glossary', tags=['Admin Glossary'])


@router.get('', response_model=PaginatedGlossaryResponse)
def list_glossary(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    search: str | None = Query(default=None),
    category: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    items, total = GlossaryService.list_glossary(db, page=page, limit=limit, search=search, category=category)
    return {'items': items, 'meta': {'page': page, 'limit': limit, 'total': total}}


@router.get('/{glossary_id}', response_model=GlossaryOut)
def get_glossary(glossary_id: int, db: Session = Depends(get_db)):
    return GlossaryService.get_glossary(db, glossary_id)


@admin_router.post('', response_model=GlossaryOut)
def create_glossary(payload: GlossaryCreate, db: Session = Depends(get_db), current_user=Depends(get_current_admin_user)):
    return GlossaryService.create_glossary(db, term=payload.term, definition=payload.definition, image=payload.image, price=payload.price, category=payload.category, created_by=current_user.id)


@admin_router.put('/{glossary_id}', response_model=GlossaryOut)
def update_glossary(glossary_id: int, payload: GlossaryUpdate, db: Session = Depends(get_db), current_user=Depends(get_current_admin_user)):
    return GlossaryService.update_glossary(db, glossary_id, **payload.dict(exclude_unset=True))


@admin_router.delete('/{glossary_id}')
def delete_glossary(glossary_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_admin_user)):
    GlossaryService.delete_glossary(db, glossary_id)
    return {'message': 'Glossary item deleted'}
