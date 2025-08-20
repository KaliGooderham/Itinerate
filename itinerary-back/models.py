from sqlalchemy import (
    Boolean,
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime,
    func,
    DECIMAL,
)
from database import Base


# TODO: add back created_at and updated_at fields at some point then update db
class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True)


# add user_id so that we can grab information pertaining to the signed-in user
# this must be done after signing in is implemented - someone must be signed in for them to create a trip
class TripInformation(Base):
    __tablename__ = "trips"
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(
        Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    title = Column(String(100))
    from_location = Column(String(100))
    to_location = Column(String(100))
    one_way = Column(Boolean)
    departure_date = Column(String(50))
    return_date = Column(String(50))
    trip_type = Column(String(50))
    adults_coming = Column(Integer)
    children_coming = Column(Integer)
    activities = Column(String(1000))
    budget_min = Column(Integer)
    budget_max = Column(Integer)


class Flights(Base):
    __tablename__ = "flights"
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"))
    flight_order_id = Column(Integer)
    airline = Column(String(100))
    one_way = Column(Boolean)
    total_duration = Column(String(25))
    cities = Column(String(255))
    departure_date = Column(String(20))
    departure_time = Column(String(20))
    arrival_date = Column(String(20))
    arrival_time = Column(String(20))
    total_price = Column(DECIMAL)
    cabin = Column(String(20))


class Stays(Base):
    __tablename__ = "stays"
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"))

    # Match json response
    name = Column(String(100))
    rating = Column(DECIMAL)
    review_count = Column(Integer)
    price_per_night = Column(DECIMAL)
    description = Column(String(250))
    link = Column(String(250))
    address = Column(String(300))
    dist_from_airport = Column(DECIMAL)
    amenities = Column(String(400))
    checkin_date = Column(String(100))
    checkin_time = Column(String(100))
    checkout_date = Column(String(100))
    checkout_time = Column(String(100))

    # added by user
    total_cost = Column(DECIMAL)
    room_count = Column(Integer)


class Experiences(Base):
    __tablename__ = "experiences"
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"))

    # what developer adds
    experience = Column(String(100))
    description = Column(String(500))
    location = Column(String(255))
    address = Column(String(300))
    cost_per_person = Column(DECIMAL)


class Itineraries(Base):
    __tablename__ = "itineraries"
    created_at = Column(DateTime, default=func.now())
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now())
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    trip_id = Column(Integer, ForeignKey("trips.id", ondelete="CASCADE"))
    bucket = Column(String(100))
    key = Column(String(35))
