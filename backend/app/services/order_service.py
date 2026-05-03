from sqlalchemy.orm import Session

from app.models import Cart, CartItem
from app.repositories.cart_repository import CartRepository
from app.repositories.order_repository import OrderRepository


class OrderService:
    @staticmethod
    def place_order(db: Session, user_id: int, total_price: float, shipping_address, payment_method: str = 'online'):
        cart = CartRepository.get_or_create_cart(db, user_id)
        if not cart.items:
            raise ValueError('Cart is empty')

        items_payload = [{'glossary_id': item.glossary_id, 'quantity': item.quantity} for item in cart.items]
        order = OrderRepository.create_order(
            db,
            user_id=user_id,
            total_price=total_price,
            items=items_payload,
            shipping_address=shipping_address.model_dump() if hasattr(shipping_address, 'model_dump') else dict(shipping_address),
            payment_method=payment_method,
        )
        CartRepository.clear_cart(db, user_id)
        return order

    @staticmethod
    def list_user_orders(db: Session, user_id: int):
        return OrderRepository.list_by_user(db, user_id)

    @staticmethod
    def list_all_orders(db: Session, status: str | None = None):
        return OrderRepository.list_all(db, status=status)
