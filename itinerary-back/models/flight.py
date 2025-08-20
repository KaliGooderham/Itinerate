from pydantic import BaseModel
from typing import Optional, List


class Flight(BaseModel):
    id: int
    user_id: Optional[int] = None
    trip_id: int
    flight_order_id: int
    departure_date: str
    departure_time: str
    arrival_date: str
    arrival_time: str
    airline: str
    cities: List[str]
    one_way: bool
    total_duration: str
    total_price: float
    cabin: str


class FlightResponse(BaseModel):
    message: str
    data: list[Flight]
