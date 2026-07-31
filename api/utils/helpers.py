import os
import uuid
from datetime import datetime, timezone


def utc_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()


def build_incident_id(prefix: str = "INC") -> str:
    return f"{prefix}-{uuid.uuid4().hex[:8].upper()}"


def get_env(name: str, default: str = "") -> str:
    return os.getenv(name, default)
