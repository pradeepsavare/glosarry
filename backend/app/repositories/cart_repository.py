from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.models import Cart, CartItem, Glossary


class CartRepository:
    @staticmethod
    def get_or_create_cart(db: Session, user_id: int) -> Cart:
        cart = db.scalar(select(Cart).where(Cart.user_id == user_id))
        if cart:
            return cart
        cart = Cart(user_id=user_id)
        db.add(cart)
        db.commit()
        db.refresh(cart)
        return cart

    @staticmethod
    def get_cart_items(db: Session, user_id: int) -> list[CartItem]:
        cart = CartRepository.get_or_create_cart(db, user_id)
        return cart.items

    @staticmethod
    def get_cart_item(db: Session, cart_item_id: int, user_id: int) -> CartItem | None:
        cart = CartRepository.get_or_create_cart(db, user_id)
        return db.scalar(select(CartItem).where(CartItem.id == cart_item_id, CartItem.cart_id == cart.id))

    @staticmethod
    def add_item(db: Session, user_id: int, glossary_id: int, quantity: int = 1) -> CartItem:
        cart = CartRepository.get_or_create_cart(db, user_id)
        glossary = db.scalar(select(Glossary).where(Glossary.id == glossary_id))
        if not glossary:
            raise ValueError('Glossary item not found')

        item = db.scalar(select(CartItem).where(CartItem.cart_id == cart.id, CartItem.glossary_id == glossary_id))
        if item:
            item.quantity += quantity
        else:
            item = CartItem(cart_id=cart.id, glossary_id=glossary_id, quantity=quantity)
            db.add(item)
        db.commit()
        db.refresh(item)
        return item

    @staticmethod
    def update_item_quantity(db: Session, cart_item_id: int, user_id: int, quantity: int) -> CartItem:
        item = CartRepository.get_cart_item(db, cart_item_id, user_id)
        if not item:
            raise ValueError('Cart item not found')
        item.quantity = quantity
        db.commit()
        db.refresh(item)
        return item

    @staticmethod
    def remove_item(db: Session, cart_item_id: int, user_id: int) -> None:
        item = CartRepository.get_cart_item(db, cart_item_id, user_id)
        if not item:
            raise ValueError('Cart item not found')
        db.delete(item)
        db.commit()

    @staticmethod
    def clear_cart(db: Session, user_id: int) -> None:
        cart = CartRepository.get_or_create_cart(db, user_id)
        db.execute(delete(CartItem).where(CartItem.cart_id == cart.id))
        db.commit()
