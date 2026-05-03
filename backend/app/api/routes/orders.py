from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.api.deps import get_current_admin_user, get_current_user, get_db
from app.schemas.schemas import OrderCreate, OrderOut
from app.services.order_service import OrderService

router = APIRouter(prefix='/api/orders', tags=['Orders'])
admin_router = APIRouter(prefix='/api/admin/orders', tags=['Admin Orders'])


@router.post('/place', response_model=OrderOut)
def place_order(payload: OrderCreate, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return OrderService.place_order(
        db,
        user_id=current_user.id,
        total_price=payload.total_price,
        shipping_address=payload.shipping_address,
        payment_method=payload.payment_method,
    )


@router.get('/my', response_model=list[OrderOut])
def my_orders(db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    return OrderService.list_user_orders(db, current_user.id)


@admin_router.get('', response_model=list[OrderOut])
def all_orders(status: str | None = Query(default=None), db: Session = Depends(get_db), current_user=Depends(get_current_admin_user)):
    return OrderService.list_all_orders(db, status=status)
