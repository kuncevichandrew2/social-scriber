from arq.connections import RedisSettings

from app.config import settings


async def ingest_posts(ctx: dict, user_id: str) -> dict[str, str]:  # type: ignore[type-arg]
    # TODO: Fetch posts from connected platforms, store in DB + Qdrant
    return {"status": "completed", "user_id": user_id}


class WorkerSettings:
    functions = [ingest_posts]
    redis_settings = RedisSettings.from_dsn(settings.redis_url)
