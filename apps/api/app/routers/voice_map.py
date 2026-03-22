from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db

router = APIRouter()


@router.get("/voice-map")
async def get_voice_map(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Return style dimensions, clusters, phrases
    return {"status": "not_implemented"}
