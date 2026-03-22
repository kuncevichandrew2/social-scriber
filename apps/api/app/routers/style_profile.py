from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db

router = APIRouter()


@router.get("/style-profile")
async def get_style_profile(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Return summary + exemplars
    return {"status": "not_implemented"}


@router.patch("/style-profile/exemplars")
async def update_exemplars(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Pin/unpin exemplars
    return {"status": "not_implemented"}
