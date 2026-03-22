from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Database
    database_url: str = "postgresql+asyncpg://socialscribe:changeme@localhost:5432/socialscribe"

    # Redis
    redis_url: str = "redis://localhost:6379/0"

    # Qdrant
    qdrant_url: str = "http://localhost:6333"
    qdrant_api_key: str = ""

    # OAuth: LinkedIn
    linkedin_client_id: str = ""
    linkedin_client_secret: str = ""
    linkedin_redirect_uri: str = "http://localhost:3000/api/auth/callback/linkedin"

    # OAuth: X (Twitter)
    twitter_client_id: str = ""
    twitter_client_secret: str = ""
    twitter_redirect_uri: str = "http://localhost:3000/api/auth/callback/twitter"

    # Telegram
    telegram_bot_token: str = ""

    # OpenRouter
    openrouter_api_key: str = ""
    openrouter_default_model: str = "claude-sonnet-4-20250514"

    # LangSmith
    langsmith_api_key: str = ""
    langsmith_project: str = "socialscribe"

    # Encryption
    encryption_master_key: str = ""

    # Auth
    nextauth_secret: str = ""

    # App
    api_url: str = "http://localhost:8000"

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
