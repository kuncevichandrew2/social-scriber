from sqlalchemy import Column, DateTime, Enum, ForeignKey, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship

from app.models.base import Base, UUIDMixin
from app.models.connected_account import Platform


class GenerationSession(Base, UUIDMixin):
    __tablename__ = "generation_sessions"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    notes = Column(Text, nullable=False)
    target_platform = Column(Enum(Platform), nullable=False)
    thread_id = Column(Text, nullable=True)
    final_output = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    user = relationship("User", back_populates="generation_sessions")
