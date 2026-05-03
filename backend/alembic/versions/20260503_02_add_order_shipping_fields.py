"""add order shipping fields

Revision ID: 20260503_02_order_ship
Revises: 20260503_01_add_glossary_image
Create Date: 2026-05-03 00:00:00.000000
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy import inspect


revision = '20260503_02_order_ship'
down_revision = '20260503_01_add_glossary_image'
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    inspector = inspect(bind)
    existing_columns = {column['name'] for column in inspector.get_columns('orders')}

    if 'payment_method' not in existing_columns:
        op.add_column('orders', sa.Column('payment_method', sa.String(length=64), nullable=True))
    if 'shipping_address_json' not in existing_columns:
        op.add_column('orders', sa.Column('shipping_address_json', sa.Text(), nullable=True))


def downgrade() -> None:
    bind = op.get_bind()
    inspector = inspect(bind)
    existing_columns = {column['name'] for column in inspector.get_columns('orders')}

    if 'shipping_address_json' in existing_columns:
        op.drop_column('orders', 'shipping_address_json')
    if 'payment_method' in existing_columns:
        op.drop_column('orders', 'payment_method')
