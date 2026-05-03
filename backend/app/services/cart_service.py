from sqlalchemy.orm import Session

from app.repositories.cart_repository import CartRepository


class CartService:
    @staticmethod
    def add_item(db: Session, user_id: int, glossary_id: int, quantity: int):
        return CartRepository.add_item(db, user_id=user_id, glossary_id=glossary_id, quantity=quantity)

    @staticmethod
    def get_items(db: Session, user_id: int):
        return CartRepository.get_cart_items(db, user_id)

    @staticmethod
    def update_quantity(db: Session, user_id: int, cart_item_id: int, quantity: int):
        return CartRepository.update_item_quantity(db, cart_item_id=cart_item_id, user_id=user_id, quantity=quantity)

    @staticmethod
    def remove_item(db: Session, user_id: int, cart_item_id: int):
        return CartRepository.remove_item(db, cart_item_id=cart_item_id, user_id=user_id)

    @staticmethod
    def clear_cart(db: Session, user_id: int):
        return CartRepository.clear_cart(db, user_id)
