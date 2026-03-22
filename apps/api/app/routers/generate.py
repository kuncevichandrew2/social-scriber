from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db

router = APIRouter()


@router.post("/generate")
async def start_generation(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Start generation, return SSE stream
    return {"status": "not_implemented"}


@router.post("/generate/{session_id}/refine")
async def refine_generation(
    session_id: str, db: AsyncSession = Depends(get_db)
) -> dict[str, str]:
    # TODO: Refine existing generation
    return {"status": "not_implemented"}
