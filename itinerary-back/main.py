import uvicorn
from fastapi import (
    FastAPI,
    HTTPException,
    Depends,
    status,
    Response,
    Request,
)
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Annotated, Optional
import json
import use_openai
from use_openai import create_itinerary_json
from database import engine, SessionLocal
from sqlalchemy.orm import Session
import models
from split_functions import (
    split_flight_dict,
    split_hotel_dict,
    split_experience_dict,
    write_json_to_dict,
    parse_itinerary_data,
)
import ast
from modules.itinerary.itinerary import roundtrip_pdf_generation, pull_from_bucket
import amadeus_apis
import os
from dotenv import load_dotenv

# TESTING CHANGE
testing = False

class User(BaseModel):
    username: str
    id: int


class UserNoID(BaseModel):
    username: str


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


class TripHotelsFlightsExperiences(BaseModel):
    trip: TripInformation
    flights: list[Flight]
    stays: list[HotelData]
    experiences: list[Experience]


app = FastAPI()
models.Base.metadata.create_all(bind=engine)

# DOCKERCHANGE: this should reflect correct links and ports
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    # KALI personal development
    "http://localhost:5173",
]

# block other requests from other servers
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

load_dotenv()
running_option = os.getenv('RUNNING_OPTION')


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


db_dependency = Annotated[Session, Depends(get_db)]


@app.get("/fetch-itinerary/{trip_id}/{bucket}/{key}")
async def fetch_itinerary(
    trip_id: int, bucket: str, key: str, request: Request, db: db_dependency
):
    # try to fetch the itinerary, and if it exists in table then return what needs to be returned for the FE to show it
    # if nothing, return a blank instance of what would need to be returned
    print(trip_id)
    print(bucket)
    print(key)
    return pull_from_bucket(key=key, bucket=bucket)


# Pass in all the user's information: Trip Information, Flights, Stays, Experiences
# Generates a json that follows the model passed in with the user information.
@app.post("/generate-itinerary/{trip_id}")
async def call_generate_itinerary(
    data: TripHotelsFlightsExperiences,
    trip_id: int,
    request: Request,
    db: db_dependency,
):
    example_json = ""
    user_id = request.cookies.get("user_id")

    # PDF_NAME could be the user_id-trip_id
    PDF_NAME = f"{user_id}-{trip_id}"

    # converting json to Python object
    with open("JsonModels/itinerary_model.json", "r") as file:
        example_json = json.load(file)

    # dumping the data passed in from Pydantic model to json
    json_user_data = data.model_dump_json(indent=4)

    # REAL CALL TO CREATE INFO
    # KALITODO: grab information from itinerary_dict and feed it into passed_dict for the pdf generation
    if not testing:
        itinerary_dict = create_itinerary_json(json_user_data, example_json)

    # ADDITION: if itinerary exists, delete it
    itinerary = (
        db.query(models.Itineraries)
        .filter(models.Itineraries.user_id == user_id)
        .filter(models.Itineraries.trip_id == trip_id)
        .first()
    )
    if itinerary:
        db.add(itinerary)
        db.delete(itinerary)
        db.commit()

    # grabbing trip information to get title, locations, and dates
    trip = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .filter(models.TripInformation.id == trip_id)
        .first()
    )

    # gets the content for the core PDF generation
    # KALITODO: this is the only thing that will need to get updated when
    # this is really functioning...
    output_text = parse_itinerary_data()

    # REAL CALL
    if not testing:
        output_text = parse_itinerary_data(itinerary_dict=itinerary_dict)

    pdf_dict: dict = roundtrip_pdf_generation(
        passed_dict={
            "title": trip.title,
            "from_location": trip.from_location,
            "to_location": trip.to_location,
            "departure_date": trip.departure_date,
            "return_date": trip.return_date,
        },
        output_text=output_text,
        pdf_name=PDF_NAME,
        push_pdf=True,
    )

    # if we know the pdf did get pushed, then add to database
    if pdf_dict["pdf_pushed"]:
        print("pushed!")
        print(f"{pdf_dict['bucket'], pdf_dict['key']}")
        itin_dict = {
            "user_id": user_id,
            "trip_id": trip_id,
            "bucket": pdf_dict["bucket"],
            "key": f"{pdf_dict['key']}.pdf",
        }
        db_itineraries = models.Itineraries(**itin_dict)
        try:
            db.add(db_itineraries)
            db.commit()
            db.refresh(db_itineraries)
            print("Itinerary entry added.")
            pull_from_bucket(key=itin_dict["key"])
        except Exception as e:
            db.rollback()
            print(f"error creating itinerary information: {e}")
            raise HTTPException(status_code=500, detail="Internal Server Error")

    # when the user goes on the trip_details page, or the page is reloaded, there is going to be a check
    # for if an entry exists in 'itineraries'.
    # if there IS an entry, that entry is going to be pulled and shown to the user


@app.get("/")
async def main_page():
    pass

@app.get("/trips")
async def get_trip_info(db: db_dependency, request: Request):
    user_id = int(request.cookies.get("user_id"))

    user_trips = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .all()
    )
    return user_trips


@app.delete("/trips", status_code=status.HTTP_200_OK)
async def delete_trip_from_trips_table(
    trip_id: int, db: db_dependency, request: Request
):
    print(trip_id)
    user_id = int(request.cookies.get("user_id"))
    print(f"/TRIPS userID: {user_id}")
    trip_to_delete = (
        db.query(models.TripInformation)
        .filter(
            models.TripInformation.user_id == user_id,
            models.TripInformation.id == trip_id,
        )
        .first()
    )

    if not trip_to_delete:
        raise HTTPException(status_code=404, detail="Trip not found")

    db.add(trip_to_delete)
    db.delete(trip_to_delete)
    db.commit()
    return {"message": f"Trip with ID {trip_id} deleted successfully"}


@app.delete("/flight-delete", status_code=status.HTTP_200_OK)
async def delete_flight_from_flights_table(
    trip_id: int, flight_order_id: int, db: db_dependency, request: Request
):
    user_id = request.cookies.get("user_id")
    print(f"trip_id: {trip_id}\nflight_order_id: {flight_order_id}")
    flight_to_delete = (
        db.query(models.Flights)
        .filter(
            models.Flights.trip_id == trip_id,
            models.Flights.flight_order_id == flight_order_id,
            models.Flights.user_id == user_id,
        )
        .first()
    )

    if not flight_to_delete:
        raise HTTPException(status_code=404, detail="Flight not found")

    db.add(flight_to_delete)
    db.delete(flight_to_delete)
    db.commit()
    return {
        "message": f"Flight under trip_id {trip_id} and flight_order_id {flight_order_id} deleted successfully"
    }


@app.delete("/stay-delete", status_code=status.HTTP_200_OK)
async def delete_stay_from_stays_table(
    trip_id: int, db: db_dependency, request: Request
):
    user_id = request.cookies.get("user_id")
    stay_to_delete = (
        db.query(models.Stays)
        .filter(models.Stays.user_id == user_id)
        .filter(models.Stays.trip_id == trip_id)
        .first()
    )
    if not stay_to_delete:
        raise HTTPException(status_code=404, detail="Stay not found")
    db.add(stay_to_delete)
    db.delete(stay_to_delete)
    db.commit()
    return {"message": f"stay under trip_id {trip_id} deleted successfully"}


class ExperienceDeletion(BaseModel):
    experience_name: str
    trip_id: int


# DELETE requests do not expect a body like POST requests do... so using the 'Body' function from
# fastapi, I can send this in. HOWEVER, I changed it to a POST request that just deletes the record, since
# DELETE bodies could potentially cause issues with certain clients, as they have the potential to be stripped.
# DELETE bodies are not overly supported.
@app.post("/experience-delete", status_code=status.HTTP_200_OK)
async def delete_experience(
    data: ExperienceDeletion,
    request: Request,
    db: db_dependency,
):
    user_id = int(request.cookies.get("user_id"))
    experience_name = data.experience_name
    trip_id = data.trip_id
    print(
        f"Deleting experience '{experience_name}' from trip {trip_id} for user {user_id}"
    )

    exp_to_delete = (
        db.query(models.Experiences)
        .filter(
            models.Experiences.user_id == user_id,
            models.Experiences.trip_id == trip_id,
            models.Experiences.experience == experience_name,
        )
        .first()
    )

    if not exp_to_delete:
        raise HTTPException(status_code=404, detail="Experience not found")

    db.delete(exp_to_delete)
    db.commit()
    return {
        "message": f"Experience '{experience_name}' under trip_id {trip_id} deleted successfully"
    }


@app.post("/add-trip", status_code=status.HTTP_201_CREATED)
async def add_user_trip_info(
    user_info: TripInformation, db: db_dependency, request: Request
):
    user_info_activity_json = user_info.dict()
    user_info_activity_json["activities"] = json.dumps(
        user_info_activity_json["activities"]
    )
    db_tripinformation = models.TripInformation(**user_info_activity_json)

    db.add(db_tripinformation)
    db.commit()
    db.refresh(db_tripinformation)

    return user_info


@app.get("/trip-summary", response_model=TripInformationID)
async def get_trip_summary(db: db_dependency, request: Request):
    user_id = request.cookies.get("user_id")

    # find the newly created trip under the user_id
    current_trip = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .order_by(models.TripInformation.created_at.desc())
        .first()
    )
    if current_trip.activities:
        current_trip.activities = ast.literal_eval(current_trip.activities)
    return current_trip


# KALITODO: add in response model later on...
# response_model=[TripInformation, list[Flight]] ???
@app.get("/trip/{trip_id}")
async def get_all_trip_information(trip_id: int, request: Request, db: db_dependency):
    user_id = request.cookies.get("user_id")
    trip = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .filter(models.TripInformation.id == trip_id)
        .first()
    )
    if trip.activities:
        trip.activities = ast.literal_eval(trip.activities)

    # ensure this is always viewed as a LIST - if there were only one flight, this would just be one 'flight' object
    flights_list = []
    flights = (
        db.query(models.Flights)
        .filter(models.Flights.user_id == user_id)
        .filter(models.Flights.trip_id == trip_id)
        .all()
    )
    if isinstance(flights, list):
        flights_list = flights
        for flight in flights_list:
            flight.cities = ast.literal_eval(flight.cities)
    else:
        flights_list.append(flights)

    stays_list = []
    stays = (
        db.query(models.Stays)
        .filter(models.Stays.user_id == user_id)
        .filter(models.Stays.trip_id == trip_id)
        .all()
    )

    if isinstance(stays, list):
        stays_list = stays
        for stay in stays_list:
            if stay.amenities:
                stay.amenities = ast.literal_eval(stay.amenities)
    else:
        stays_list.append(stays)

    experiences_list = []
    experiences = (
        db.query(models.Experiences)
        .filter(models.Experiences.user_id == user_id)
        .filter(models.Experiences.trip_id == trip_id)
        .all()
    )
    if isinstance(experiences, list):
        experiences_list = experiences
    else:
        experiences_list.append(experiences)

    itinerary = (
        db.query(models.Itineraries)
        .filter(models.Itineraries.user_id == user_id)
        .filter(models.Itineraries.trip_id == trip_id)
        .first()
    )

    return {
        "trip": trip,
        "flights": flights_list,
        "stays": stays_list,
        "experiences": experiences_list,
        "itinerary": itinerary,
    }


# KALITODO: put in logic for actually getting hotel based on the user information
@app.post("/hotel-options")
async def generate_hotel_options(data: SendTripID, request: Request, db: db_dependency):
    user_id = request.cookies.get("user_id")
    trip_data = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .filter(models.TripInformation.id == data.trip_id)
        .first()
    )

    # TAKE LINE OUT DURING TESTING...
    if not testing:
        openai_hotel_response = use_openai.generate_hotel_options(trip_data.adults_coming, trip_data.children_coming, trip_data.trip_type, trip_data.to_location)

    # use flight_data later on? want this to be scalable... user may-or-may-not have flights - skip for now
    # flight_data = db.query(models.Flights.trip_id == trip_id, models.Flights.user_id == user_id)

    # ADD IN FOR TESTING...
    if testing:
        openai_hotel_response = use_openai.write_json_to_dict(
            "TestingFiles//hotel_example_response.json"
        )

    hotel_list = split_hotel_dict(openai_hotel_response)
    return hotel_list


# KALITODO: get experiencesb ased on user information
@app.post("/experience-options/{trip_id}")
async def generate_experience_options(
    trip_id: int, request: Request, db: db_dependency
):
    user_id = request.cookies.get("user_id")

    trip_data = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .filter(models.TripInformation.id == trip_id)
        .first()
    )

    # USE FOR REAL IMPLEMENTATION
    if not testing:
        experience_response = use_openai.generate_experiences(trip_data.to_location, trip_data.activities, trip_data.departure_date, trip_data.return_date)

    # USE WHEN TESTING...
    if testing:
        experience_response = use_openai.write_json_to_dict(
            "TestingFiles//experiences_example_response.json"
        )

    experience_list = split_experience_dict(experience_response)

    return experience_list


# Immediately called after the "Trip Summary" page
# This will collect the flight information for the trip
@app.post("/flight-options")
async def generate_flight_options(
    trip: SendTripID, request: Request, db: db_dependency
):
    print("Generating flight options...")
    # collecting information...
    trip_id = trip.trip_id
    user_id = request.cookies.get("user_id")
    trip_data = (
        db.query(models.TripInformation)
        .filter(models.TripInformation.user_id == user_id)
        .filter(models.TripInformation.id == trip_id)
        .first()
    )

    # KALITODO: error handling if a valid json is not given, and the system hangs
    # PUT BACK IN AFTER TESTING
    if not testing:
        amadeus_post_request_dict = use_openai.generate_flight_post_request(trip_data)

    # KALITODO: it is possible that the location given has an airport that does not have flights available for the destination, and vice versa
    # amadeus_response is in the form of a dictionary
    # PUT BACK IN AFTER TESTING
    if not testing:
        amadeus_response = amadeus_apis.get_access_token(amadeus_post_request_dict)

    # have a script which will break up the dictionaries into flights that are going to and from the place desired, and it'll return
    # a list of dictionaries so it'll be easier to display

    # KALITODO: USE FOR TESTING
    if testing:
        amadeus_response = use_openai.write_json_to_dict(
            "TestingFiles/testing_flight_info.json"
        )

    flight_dict_list = split_flight_dict(amadeus_response)
    return flight_dict_list
    # return amadeus_response


# confirming the flight(s) and adding to the 'flights' table
@app.post("/confirm-flight", status_code=status.HTTP_200_OK)
async def confirm_flight(flights: list[Flight], db: db_dependency, request: Request):
    user_id = request.cookies.get("user_id")
    print("Confirming Flight(s)...")

    # if round-trip, then there will be two flights in the list to loop through
    for flight in flights:
        # deleting flight.id so it does not get committed to the table as the PK
        del flight.id
        flight.user_id = int(user_id)

        # checking if the flight exists based on the user_id, trip_id, and flight_order_id
        flight_exists = (
            db.query(models.Flights)
            .join(
                models.TripInformation,
                models.Flights.trip_id == models.TripInformation.id,
            )
            .join(models.User, models.TripInformation.user_id == models.User.id)
            .filter(
                models.User.id == user_id,
                models.TripInformation.id == flight.trip_id,
                models.Flights.flight_order_id == flight.flight_order_id,
            )
            .first()
        )

        if flight_exists:
            print("Flights for this trip already exist.")
            raise HTTPException(
                status_code=400, detail="Flights for user and trip already exist."
            )

        db_flight = models.Flights(**flight.model_dump())
        try:
            db_flight.cities = json.dumps(db_flight.cities)
            db.add(db_flight)
            db.commit()
            db.refresh(db_flight)
            print("Flight(s) committed successfully.")
        except Exception as e:
            db.rollback()
            print(f"Error adding flight(s) to database: {e}.")
            raise HTTPException(status_code=500, detail="Internal Server Error")

    return FlightResponse(message="success", data=flights)


# KALITODO: Make it so that user can have multiple stays under one trip, BUT need to update to add a hotel_order_id
@app.post("/confirm-stay")
async def add_hotel_to_db(hotel_data: HotelData, request: Request, db: db_dependency):
    user_id = int(request.cookies.get("user_id"))
    existing_stay = (
        db.query(models.Stays)
        .filter(
            models.Stays.user_id == user_id, models.Stays.trip_id == hotel_data.trip_id
        )
        .all()
    )
    if existing_stay:
        print("Stay for this trip already exists.")
        raise HTTPException(status_code=400, detail="Trip already has a stay.")
    else:
        hotel_data.user_id = user_id
        db_stay = models.Stays(**hotel_data.model_dump())
        try:
            if db_stay.amenities:
                db_stay.amenities = json.dumps(db_stay.amenities)
            db.add(db_stay)
            db.commit()
            db.refresh(db_stay)
            return {"message": "success"}
        except Exception as e:
            db.rollback()
            print(f"error creating stay in table: {e}")


@app.get("/current-experiences/{trip_id}")
async def get_current_experiences(trip_id: int, request: Request, db: db_dependency):
    user_id = int(request.cookies.get("user_id"))
    existing_experiences = (
        db.query(models.Experiences)
        .filter(models.Experiences.user_id == user_id)
        .filter(models.Experiences.trip_id == trip_id)
        .all()
    )
    if existing_experiences:
        return {"message": "Experiences found.", "experiences": existing_experiences}
    else:
        return {"message": "No experiences found.", "experiences": []}


@app.post("/confirm-manual-experience")
async def confirm_manual_experience(
    exp: Experience, request: Request, db: db_dependency
):
    exp.user_id = int(request.cookies.get("user_id"))

    try:
        existing_experience = (
            db.query(models.Experiences)
            .filter(models.Experiences.user_id == exp.user_id)
            .filter(models.Experiences.trip_id == exp.trip_id)
            .filter(models.Experiences.experience == exp.experience)
            .first()
        )
        if existing_experience:
            print(f"Experience '{exp.experience}' already exists for the current trip.")
            return {"message": "experience already exists"}
        else:
            try:
                db_experience = models.Experiences(**exp.model_dump())
                db.add(db_experience)
                db.commit()
                db.refresh(db_experience)
                print("experience committed to database.")
                return {"message": "success"}
            except Exception as e:
                db.rollback()
                print(f"Error creating experience: {e}")
    except Exception as e:
        raise HTTPException(status_code=500, detail="Internal Server Error")


# if there is an item in the database that is no longer in the list that got submitted, delete it
# create a set of already-created experiences with their names as the keys
# once the for loop is done, query models.Experiences for all under the user_id and user_trip
# go through the list, checking to see if the name/experience is in the set
# if not in the set, pass it over to /experience-delete
@app.post("/confirm-experiences")
async def add_experiences_to_db(
    data: ExperiencesPOSTRequest, request: Request, db: db_dependency
):
    user_id = int(request.cookies.get("user_id"))
    # set of experiences in list, in order to query database to get rid of any experiences that were not passed in
    experience_set = set()

    for experience in data.experiences:
        experience.user_id = user_id
        experience.trip_id = data.trip_id

        # going through list of experiences and adding the name of the experience to the set
        experience_set.add(experience.experience)

        try:
            existing_experience = (
                db.query(models.Experiences)
                .filter(models.Experiences.user_id == user_id)
                .filter(models.Experiences.trip_id == data.trip_id)
                .filter(models.Experiences.experience == experience.experience)
                .first()
            )
            if existing_experience:
                print(
                    f"Experience '{experience.experience}' already exists for current trip."
                )
            else:
                try:
                    db_experience = models.Experiences(**experience.model_dump())
                    db.add(db_experience)
                    db.commit()
                    db.refresh(db_experience)
                    print("Experience committed to database.")
                except Exception as e:
                    db.rollback()
                    print(f"Error creating experience: {e}")
        except Exception as e:
            raise HTTPException(status_code=500, detail="Internal Server Error")

    try:
        # checking in list of all the experiences
        possible_deletions = (
            db.query(models.Experiences)
            .filter(models.Experiences.user_id == user_id)
            .filter(models.Experiences.trip_id == data.trip_id)
            .all()
        )
        if possible_deletions:
            for experience in possible_deletions:
                # if the experience name did not exist in the list of experiences submitted by the user
                # this will filter out experiences that were deselected, as when one is deselected, it got taken out of array before submit
                if experience.experience not in experience_set:
                    print(f"Deleting {experience.experience}...")
                    to_delete = ExperienceDeletion(
                        experience_name=experience.experience, trip_id=data.trip_id
                    )
                    await delete_experience(to_delete, request, db)
    except Exception as e:
        print(e)
        raise HTTPException(status_code=500, detail="Internal Server Error")

    return {"message": "success"}


# returns the number of existing flights under the given trip_id and the user_id from cookies
@app.get("/num-flights-user-trip")
async def get_flights(trip_id: int, request: Request, db: db_dependency):
    user_id = int(request.cookies.get("user_id"))
    existing_flights = (
        db.query(models.Flights)
        .filter(models.Flights.user_id == user_id, models.Flights.trip_id == trip_id)
        .all()
    )

    return len(existing_flights)


@app.post("/create-account", status_code=status.HTTP_201_CREATED)
async def add_user(user: UserNoID, db: db_dependency):
    # check if the username already exists in the 'users' table
    print(user)
    existing_user = (
        db.query(models.User).filter(models.User.username == user.username).first()
    )
    if existing_user:
        print(f"Username '{user.username}' already exists.")
        raise HTTPException(status_code=400, detail="Username already exists.")
    # user does not already exist: commit to db
    db_user = models.User(**user.dict())
    try:
        db_user = models.User(**user.model_dump())
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        print("Username committed to db.")
        return db_user
    except Exception as e:
        db.rollback()
        print(f"error creating user: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")


@app.post("/signin", status_code=status.HTTP_200_OK)
async def fetch_username(
    user: User, db: db_dependency, response: Response, request: Request
):
    existing_user = (
        db.query(models.User).filter(models.User.username == user.username).first()
    )
    if existing_user:
        print(f"Signing in with username '{existing_user.username}'")
        print(f"ID number: {existing_user.id}")

        # Set user_id as a cookie (cast to a str, so must be cast back to int when being used as such)
        response.set_cookie(key="user_id", value=existing_user.id)
        response.set_cookie(
            key="username", value=existing_user.username, httponly=True, secure=True
        )
        return User(username=existing_user.username, id=existing_user.id)
    else:
        raise HTTPException(status_code=400, detail="No such username exists.")


# clears the cookies for user_id and username
# called inside "logout" function in AuthContent
@app.post("/logout", status_code=status.HTTP_200_OK)
async def logout_user(response: Response):
    response.set_cookie(key="user_id", value="", expires=0)
    response.set_cookie(key="username", value="", expires=0)
    print("Logged out successfully.")
    return {"message": "Logged out successfully."}


# BUG: cannot set the response model or cast the return output as TripInformation
# maybe not important since we know it is an instance of TripInformation, but for the sake of consistenty, come back to figure out why
@app.get("/user-trip-info")
async def get_user_trip_info(user_id: int, trip_id: int, db: db_dependency):
    current_trip = (
        db.query(models.TripInformation)
        .filter(
            models.TripInformation.user_id == user_id,
            models.TripInformation.id == trip_id,
        )
        .first()
    )
    return current_trip


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
