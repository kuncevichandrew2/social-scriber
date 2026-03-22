from sqlalchemy import Column, DateTime, Enum, ForeignKey, Text
from sqlalchemy.dialects.postgresql import JSONB, UUID
from sqlalchemy.orm import relationship

from app.models.base import Base, UUIDMixin
from app.models.connected_account import Platform


class Post(Base, UUIDMixin):
    __tablename__ = "posts"

    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    platform = Column(Enum(Platform), nullable=False)
    platform_post_id = Column(Text, nullable=False)
    content = Column(Text, nullable=False)
    posted_at = Column(DateTime(timezone=True), nullable=False)
    engagement = Column(JSONB, nullable=True)
    qdrant_point_id = Column(UUID(as_uuid=True), nullable=True)

    user = relationship("User", back_populates="posts")
