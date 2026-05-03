from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin_user, get_db
from app.repositories.user_repository import UserRepository
from app.schemas.schemas import UserOut

router = APIRouter(prefix='/api/admin', tags=['Admin'])


@router.get('/users', response_model=list[UserOut])
def list_users(db: Session = Depends(get_db), current_user=Depends(get_current_admin_user)):
    return UserRepository.list_users(db)
