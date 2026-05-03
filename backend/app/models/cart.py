from datetime import datetime

from sqlalchemy import Column, DateTime, ForeignKey, Integer
from sqlalchemy.orm import relationship

from app.db.base import Base


class Cart(Base):
    __tablename__ = 'carts'

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id', ondelete='CASCADE'), nullable=False, unique=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship('User', back_populates='cart')
    items = relationship('CartItem', back_populates='cart', cascade='all, delete-orphan')


class CartItem(Base):
    __tablename__ = 'cart_items'

    id = Column(Integer, primary_key=True, index=True)
    cart_id = Column(Integer, ForeignKey('carts.id', ondelete='CASCADE'), nullable=False)
    glossary_id = Column(Integer, ForeignKey('glossary.id', ondelete='CASCADE'), nullable=False)
    quantity = Column(Integer, nullable=False, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    cart = relationship('Cart', back_populates='items')
    glossary = relationship('Glossary', back_populates='cart_items')

    @property
    def term(self) -> str:
        return self.glossary.term if self.glossary else ''

    @property
    def definition(self) -> str:
        return self.glossary.definition if self.glossary else ''

    @property
    def price(self) -> float:
        return self.glossary.price if self.glossary else 0.0

    @property
    def category(self) -> str | None:
        return self.glossary.category if self.glossary else None
