from pydantic import BaseModel
from typing import Optional, List


class HotelData(BaseModel):
    id: Optional[int] = None
    user_id: Optional[int] = None
    trip_id: int

    name: str
    rating: Optional[float] = None
    review_count: Optional[int] = None
    price_per_night: Optional[float] = None
    description: Optional[str] = None
    link: str
    address: str
    dist_from_airport: Optional[float] = None
    amenities: Optional[List[str]] = None
    checkin_date: str
    checkin_time: str
    checkout_date: str
    checkout_time: str
    total_cost: Optional[float] = None
    room_count: Optional[int] = None

    class Config:
        extra = "ignore"  # Ignores any missing or extra fields
