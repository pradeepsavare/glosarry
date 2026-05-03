import json

from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.models import Glossary, Order, OrderItem


class OrderRepository:
    @staticmethod
    def get_by_id(db: Session, order_id: int) -> Order | None:
        return db.scalar(select(Order).where(Order.id == order_id))

    @staticmethod
    def list_by_user(db: Session, user_id: int) -> list[Order]:
        return db.scalars(select(Order).where(Order.user_id == user_id).order_by(Order.created_at.desc())).all()

    @staticmethod
    def list_all(db: Session, status: str | None = None) -> list[Order]:
        query = select(Order).order_by(Order.created_at.desc())
        if status:
            query = query.where(Order.status == status)
        return db.scalars(query).all()

    @staticmethod
    def create_order(db: Session, user_id: int, total_price: float, items: list[dict[str, int]], shipping_address: dict | None = None, payment_method: str | None = None) -> Order:
        order = Order(
            user_id=user_id,
            total_price=total_price,
            payment_method=payment_method,
            shipping_address_json=json.dumps(shipping_address or {}),
        )
        db.add(order)
        db.flush()

        order_items = []
        for item_payload in items:
            glossary = db.scalar(select(Glossary).where(Glossary.id == item_payload['glossary_id']))
            if not glossary:
                raise ValueError(f"Glossary item {item_payload['glossary_id']} not found")
            order_item = OrderItem(
                order=order,
                glossary=glossary,
                quantity=item_payload['quantity'],
                price=glossary.price,
            )
            order_items.append(order_item)
            db.add(order_item)

        db.commit()
        db.refresh(order)
        return order
