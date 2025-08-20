from pydantic import BaseModel
from typing import Optional, List


class SendTripID(BaseModel):
    trip_id: int


class TripInformation(BaseModel):
    title: str
    user_id: Optional[int] = None
    to_location: str
    from_location: str
    one_way: Optional[bool] = False
    departure_date: str
    return_date: str
    trip_type: str
    adults_coming: int
    children_coming: int
    activities: List[str]
    budget_min: int
    budget_max: int


class TripInformationID(BaseModel):
    id: int
    title: str
    user_id: int
    to_location: str
    from_location: str
    one_way: Optional[bool] = False
    departure_date: str
    return_date: str
    trip_type: str
    adults_coming: int
    children_coming: int
    activities: List[str]
    budget_min: int
    budget_max: int
