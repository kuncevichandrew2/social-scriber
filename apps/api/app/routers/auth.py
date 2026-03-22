from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db

router = APIRouter()


@router.post("/linkedin/callback")
async def linkedin_callback(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Implement LinkedIn OAuth callback
    return {"status": "not_implemented"}


@router.post("/twitter/callback")
async def twitter_callback(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Implement Twitter/X OAuth callback
    return {"status": "not_implemented"}


@router.post("/telegram/callback")
async def telegram_callback(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Implement Telegram auth callback
    return {"status": "not_implemented"}


@router.get("/me")
async def get_current_user(db: AsyncSession = Depends(get_db)) -> dict[str, str]:
    # TODO: Return current user + connected accounts
    return {"status": "not_implemented"}
