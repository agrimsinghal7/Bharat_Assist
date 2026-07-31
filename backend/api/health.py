from fastapi import APIRouter

router = APIRouter(prefix="/api", tags=["health"])

@router.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "Bharat Assist API",
        "mode": "production-ready prototype"
    }
