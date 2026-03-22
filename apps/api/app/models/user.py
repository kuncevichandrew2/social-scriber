from sqlalchemy import Column, Text
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin, UUIDMixin


class User(Base, UUIDMixin, TimestampMixin):
    __tablename__ = "users"

    email = Column(Text, unique=True, nullable=False)

    connected_accounts = relationship("ConnectedAccount", back_populates="user")
    posts = relationship("Post", back_populates="user")
    style_profile = relationship("StyleProfile", back_populates="user", uselist=False)
    generation_sessions = relationship("GenerationSession", back_populates="user")
