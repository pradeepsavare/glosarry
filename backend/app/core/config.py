import os
from typing import List

from dotenv import load_dotenv
from pydantic_settings import BaseSettings, SettingsConfigDict

load_dotenv()


class Settings(BaseSettings):
    model_config = SettingsConfigDict(case_sensitive=True)

    app_name: str = 'Glossary Ordering System'
    env_name: str = os.getenv('ENV_NAME', 'development')
    secret_key: str = os.getenv('SECRET_KEY', 'change-this-secret')
    algorithm: str = 'HS256'
    access_token_expire_minutes: int = int(os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES', '1440'))
    database_user: str = os.getenv('DATABASE_USER', 'root')
    database_password: str = os.getenv('DATABASE_PASSWORD', 'password')
    database_host: str = os.getenv('DATABASE_HOST', 'localhost')
    database_port: str = os.getenv('DATABASE_PORT', '3306')
    database_name: str = os.getenv('DATABASE_NAME', 'glossary_db')
    cors_origins: List[str] = [origin.strip() for origin in os.getenv('CORS_ORIGINS', 'http://localhost:5173').split(',') if origin.strip()]

    @property
    def database_url(self) -> str:
        return f'mysql+pymysql://{self.database_user}:{self.database_password}@{self.database_host}:{self.database_port}/{self.database_name}'


settings = Settings()
