import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.admin import router as admin_router
from app.api.routes.auth import router as auth_router
from app.api.routes.cart import router as cart_router
from app.api.routes.glossary import admin_router as glossary_admin_router
from app.api.routes.glossary import router as glossary_router
from app.api.routes.orders import admin_router as orders_admin_router
from app.api.routes.orders import router as orders_router
from app.core.config import settings
from app.db.base import Base
from app.db.session import engine, SessionLocal
from app.exceptions.handlers import register_exception_handlers
from app.services.auth_service import AuthService
from app.models import *  # noqa: F401,F403

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger('glossary-ordering-system')


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        try:
            AuthService.ensure_default_admin(db)
        except Exception as e:
            logger.warning(f'Could not seed default admin on startup: {e}')
    finally:
        db.close()
    yield


app = FastAPI(
    title=settings.app_name,
    version='1.0.0',
    description='Production-ready Glossary Ordering System API',
    docs_url='/docs',
    redoc_url='/redoc',
    openapi_tags=[
        {'name': 'Auth', 'description': 'Authentication and registration'},
        {'name': 'Glossary', 'description': 'Public glossary browsing'},
        {'name': 'Admin Glossary', 'description': 'Glossary management for admins'},
        {'name': 'Cart', 'description': 'Cart management for users'},
        {'name': 'Orders', 'description': 'Order placement and history'},
        {'name': 'Admin Orders', 'description': 'Administrative order access'},
        {'name': 'Admin', 'description': 'Administrative user utilities'},
    ],
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=False,
    allow_methods=['*'],
    allow_headers=['*'],
)

register_exception_handlers(app)

app.include_router(auth_router)
app.include_router(glossary_router)
app.include_router(glossary_admin_router)
app.include_router(cart_router)
app.include_router(orders_router)
app.include_router(orders_admin_router)
app.include_router(admin_router)
