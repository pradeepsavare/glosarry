from datetime import datetime
import json

from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.db.base import Base
from app.utils.constants import OrderStatus


class Order(Base):
    __tablename__ = 'orders'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    total_price = Column(Float, nullable=False, default=0.0)
    status = Column(String(32), nullable=False, default=OrderStatus.PENDING)
    payment_method = Column(String(64), nullable=True)
    shipping_address_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship('User', back_populates='orders')
    order_items = relationship('OrderItem', back_populates='order', cascade='all, delete-orphan')

    @property
    def shipping_address(self):
        if not self.shipping_address_json:
            return None
        try:
            return json.loads(self.shipping_address_json)
        except Exception:
            return None


class OrderItem(Base):
    __tablename__ = 'order_items'

    id = Column(Integer, primary_key=True, index=True)
    order_id = Column(Integer, ForeignKey('orders.id', ondelete='CASCADE'), nullable=False)
    glossary_id = Column(Integer, ForeignKey('glossary.id', ondelete='SET NULL'), nullable=True)
    quantity = Column(Integer, nullable=False, default=1)
    price = Column(Float, nullable=False, default=0.0)

    order = relationship('Order', back_populates='order_items')
    glossary = relationship('Glossary', back_populates='order_items')

    @property
    def term(self) -> str:
        return self.glossary.term if self.glossary else ''

    @property
    def definition(self) -> str:
        return self.glossary.definition if self.glossary else ''
