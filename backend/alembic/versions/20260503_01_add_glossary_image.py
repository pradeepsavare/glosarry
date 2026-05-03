"""add glossary image column

Revision ID: 20260503_01_add_glossary_image
Revises:
Create Date: 2026-05-03 00:00:00.000000
"""

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '20260503_01_add_glossary_image'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column('glossary', sa.Column('image', sa.String(length=512), nullable=True))


def downgrade() -> None:
    op.drop_column('glossary', 'image')
