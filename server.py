from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.routes.emergency import router as emergency_router

app = FastAPI(
    title="Bharat Assist 360 - AI Emergency Response Backend API",
    description="Production-style FastAPI backend for emergency triage, routing, and response orchestration.",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(emergency_router)


@app.get("/")
def read_root() -> dict:
    return {
        "status": "ONLINE",
        "service": "Bharat Assist 360 AI Emergency Backend",
        "docs_url": "/docs",
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
