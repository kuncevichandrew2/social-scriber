from sqlalchemy import Column, DateTime, ForeignKey, Text, func
from sqlalchemy.dialects.postgresql import ARRAY, JSONB, UUID
from sqlalchemy.orm import relationship

from app.models.base import Base, UUIDMixin


class StyleProfile(Base, UUIDMixin):
    __tablename__ = "style_profiles"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), unique=True, nullable=False)
    summary = Column(Text, nullable=True)
    dimensions = Column(JSONB, nullable=True)
    exemplar_ids = Column(ARRAY(UUID(as_uuid=True)), nullable=True)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    user = relationship("User", back_populates="style_profile")
