from pydantic import BaseModel
from typing import Optional, List


class Experience(BaseModel):
    user_id: Optional[int] = None
    trip_id: Optional[int] = None
    experience: str
    description: str
    location: str
    address: str
    cost_per_person: float


class ExperiencesPOSTRequest(BaseModel):
    experiences: list[Experience]
    trip_id: int
