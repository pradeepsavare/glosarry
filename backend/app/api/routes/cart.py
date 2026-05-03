from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import get_current_user, get_db
from app.schemas.schemas import CartItemCreate, CartItemOut, CartItemUpdate
from app.services.cart_service import CartService

router = APIRouter(prefix='/api/cart', tags=['Cart'])


@router.post('/add', response_model=CartItemOut)
def add_item(payload: CartItemCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    item = CartService.add_item(db, current_user.id, payload.glossary_id, payload.quantity)
    return item


@router.get('', response_model=list[CartItemOut])
def get_cart(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return CartService.get_items(db, current_user.id)


@router.put('/update/{cart_item_id}', response_model=CartItemOut)
def update_item(cart_item_id: int, payload: CartItemUpdate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return CartService.update_quantity(db, current_user.id, cart_item_id, payload.quantity)


@router.delete('/remove/{cart_item_id}')
def remove_item(cart_item_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    CartService.remove_item(db, current_user.id, cart_item_id)
    return {'message': 'Cart item removed'}
