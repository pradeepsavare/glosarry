from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field, validator


def to_camel(string: str) -> str:
    parts = string.split('_')
    return parts[0] + ''.join(word.capitalize() for word in parts[1:])


class CamelModel(BaseModel):
    model_config = ConfigDict(
        alias_generator=to_camel,
        validate_by_name=True,
        from_attributes=True,
    )


class TokenResponse(CamelModel):
    access_token: str
    token_type: str = 'bearer'


class RoleOut(CamelModel):
    id: int
    name: str
    description: Optional[str] = None


class UserBase(CamelModel):
    name: str
    email: EmailStr


class UserCreate(UserBase):
    password: str
    role: Optional[str] = Field(default='USER')


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserOut(UserBase):
    id: int
    role: str
    created_at: datetime
    updated_at: Optional[datetime] = None


class AuthResponse(CamelModel):
    user: UserOut
    token: str


class GlossaryBase(CamelModel):
    term: str
    definition: str
    image: Optional[str] = None
    price: float = 0.0
    category: Optional[str] = None


class GlossaryCreate(GlossaryBase):
    image: str


class GlossaryUpdate(CamelModel):
    term: Optional[str] = None
    definition: Optional[str] = None
    image: Optional[str] = None
    price: Optional[float] = None
    category: Optional[str] = None


class GlossaryOut(GlossaryBase):
    id: int
    created_by: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None


class CartItemCreate(CamelModel):
    glossary_id: int
    quantity: Optional[int] = Field(default=1, ge=1)


class CartItemUpdate(CamelModel):
    quantity: int = Field(ge=1)


class CartItemOut(CamelModel):
    id: int
    glossary_id: int
    quantity: int
    term: str
    definition: str
    price: float
    category: Optional[str] = None


class ShippingAddress(CamelModel):
    name: str
    email: EmailStr
    phone: str
    address: str
    city: str
    state: str
    zip_code: str


class OrderItemCreate(CamelModel):
    glossary_id: int
    quantity: int = Field(gt=0)


class OrderItemOut(CamelModel):
    id: int
    glossary_id: Optional[int]
    quantity: int
    price: float
    term: str
    definition: str


class OrderCreate(CamelModel):
    shipping_address: ShippingAddress
    payment_method: str = 'online'
    total_price: float

    @validator('total_price')
    def total_price_must_be_positive(cls, value: float) -> float:
        if value <= 0:
            raise ValueError('total_price must be greater than zero')
        return value


class OrderOut(CamelModel):
    id: int
    user_id: int
    total_price: float
    status: str
    shipping_address: ShippingAddress
    order_items: List[OrderItemOut]
    payment_method: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None


class PaginationMeta(CamelModel):
    page: int
    limit: int
    total: int


class PaginatedGlossaryResponse(CamelModel):
    items: List[GlossaryOut]
    meta: PaginationMeta
