from datetime import datetime

from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.db.base import Base


class Glossary(Base):
    __tablename__ = 'glossary'

    id = Column(Integer, primary_key=True, index=True)
    term = Column(String(200), nullable=False, unique=True, index=True)
    definition = Column(Text, nullable=False)
    image = Column(String(512), nullable=True)
    price = Column(Float, nullable=False, default=0.0)
    category = Column(String(128), nullable=True)
    created_by = Column(Integer, ForeignKey('users.id', ondelete='SET NULL'), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    created_by_user = relationship('User', backref='glossary_items')
    cart_items = relationship('CartItem', back_populates='glossary', cascade='all, delete-orphan')
    order_items = relationship('OrderItem', back_populates='glossary', cascade='all, delete-orphan')
