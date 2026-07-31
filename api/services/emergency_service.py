from typing import Dict, List

from api.utils.helpers import build_incident_id, utc_timestamp


class EmergencyService:
    def __init__(self) -> None:
        self.resources = [
            {
                "id": "HOSP-1",
                "name": "AIIMS Trauma Center",
                "type": "Trauma Hospital & ICU",
                "category": "MEDICAL",
                "address": "Safdarjung, New Delhi",
                "phone": "011-26588500",
                "distance": "1.8 km",
                "eta": "4 mins",
                "lat": 28.5672,
                "lng": 77.2100,
            },
            {
                "id": "POLICE-1",
                "name": "Central PCR Station",
                "type": "Police Assistance",
                "category": "CRIME",
                "address": "Connaught Place, New Delhi",
                "phone": "100",
                "distance": "1.2 km",
                "eta": "3 mins",
                "lat": 28.6315,
                "lng": 77.2167,
            },
            {
                "id": "BLOOD-1",
                "name": "Red Cross Blood Bank",
                "type": "24/7 Blood Support",
                "category": "MEDICAL",
                "address": "Red Cross Road, New Delhi",
                "phone": "011-23716441",
                "distance": "2.1 km",
                "eta": "5 mins",
                "lat": 28.6210,
                "lng": 77.2140,
            },
        ]

    def classify(self, query: str, language: str = "en") -> Dict[str, object]:
        query_lower = (query or "").lower()
        category = "MEDICAL"
        title = "Medical Crisis"
        color = "#ff3b5c"
        severity = "Critical"

        if any(token in query_lower for token in ["crash", "accident", "car", "bike", "collision"]):
            category = "ROAD_ACCIDENT"
            title = "Road Accident"
            color = "#ff9f1c"
            severity = "Critical"
        elif any(token in query_lower for token in ["fire", "smoke", "burning", "blast"]):
            category = "FIRE"
            title = "Fire Emergency"
            color = "#ff5252"
            severity = "High"
        elif any(token in query_lower for token in ["women", "harassment", "unsafe", "threat", "stalking"]):
            category = "WOMEN_SAFETY"
            title = "Women's Safety SOS"
            color = "#a855f7"
            severity = "Critical"
        elif any(token in query_lower for token in ["robbery", "crime", "fight", "police"]):
            category = "CRIME"
            title = "Crime / Police Assistance"
            color = "#3b82f6"
            severity = "High"

        incident_id = build_incident_id()
        return {
            "incident_id": incident_id,
            "category": category,
            "title": title,
            "severity": severity,
            "confidence": "97%",
            "color": color,
            "language": language,
            "timestamp": utc_timestamp(),
            "actions": [
                {"id": "ACT-1", "text": "Trigger instant multi-agency dispatch", "completed": True},
                {"id": "ACT-2", "text": "Locate the nearest verified facility", "completed": True},
                {"id": "ACT-3", "text": "Share live location with emergency contacts", "completed": True},
                {"id": "ACT-4", "text": "Activate first-aid guidance", "completed": True},
            ],
        }

    def get_resources(self, category: str = "MEDICAL") -> Dict[str, object]:
        filtered = [resource for resource in self.resources if category in {"ALL", resource["category"]} or resource["category"] == category]
        return {"resources": filtered}
