from pydantic import BaseModel
from typing import Optional, List
from flight import Flight
from trip import TripInformation
from stay import HotelData
from experience import Experience


class TripHotelsFlightsExperiences(BaseModel):
    trip: TripInformation
    flights: list[Flight]
    stays: list[HotelData]
    experiences: list[Experience]
