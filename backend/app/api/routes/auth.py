from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.deps import get_db
from app.core.security import create_access_token
from app.schemas.schemas import AuthResponse, TokenResponse, UserCreate, UserLogin, UserOut
from app.services.auth_service import AuthService

router = APIRouter(prefix='/api/auth', tags=['Auth'])


@router.post('/register', response_model=AuthResponse)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    try:
        user = AuthService.register_user(db, name=payload.name, email=payload.email, password=payload.password, role=payload.role)
    except ValueError as exc:
        if str(exc) == 'Email already exists':
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail=str(exc))
        raise
    token = create_access_token(user.email)
    return {'user': user, 'token': token}


@router.post('/login', response_model=AuthResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = AuthService.authenticate_user(db, email=payload.email, password=payload.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid credentials')
    token = create_access_token(user.email)
    return {'user': user, 'token': token}
