from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db

router = APIRouter()


@router.post("/ingest")
async def trigger_ingest(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Trigger ingest_and_analyse graph (async via ARQ)
    return {"status": "not_implemented"}
