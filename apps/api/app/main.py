from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, generate, health, ingest, style_profile, voice_map

app = FastAPI(
    title="SocialScribe API",
    description="AI-powered social media post generation in your voice",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(ingest.router, tags=["ingest"])
app.include_router(voice_map.router, tags=["voice-map"])
app.include_router(style_profile.router, tags=["style-profile"])
app.include_router(generate.router, tags=["generate"])
