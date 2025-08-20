"""
split_functions.py

A module which holds functions to break up returned jsons/dictionaries from APIs.
The data is typically return as lists of elements of the data scraped from the API response.
The flights, stays/hotels, and experience responses from their APIs are handled here.

"""

from enum import Enum
from pydantic import BaseModel, ValidationError
import json
import pdfkit
import jinja2
from modules.itinerary.itinerary import generate_output_text


class FlightDict(BaseModel):
    cities: list[str]
    departure_date: str
    departure_time: str
    arrival_date: str
    arrival_time: str
    total_duration: str
    total_price: float
    airline: str
    origin_iata: str
    destination_iata: str
    one_way: bool
    num_connecting_flights: int
    cabin: str
    city_codes: list[str]


class HotelDict(BaseModel):
    name: str
    rating: float
    review_count: int
    price_per_night: int
    description: str
    link: str
    address: str
    dist_from_airport: float
    amenities: list[str]
    checkout_time: str
    checkin_time: str


class ExperienceDict(BaseModel):
    experience: str
    description: str
    cost_per_person: float
    location: str
    address: str


# From Amadeus Open Flight Search API: returns a list of Python dictionaries
def split_flight_dict(flight_dict):
    """
    Attemps to parse the response from the Amadeus Open Flight Search API for relavant information.

    Args:
        flight_dict (dict): Python dictionary that was previously the API response in json format.

    Returns:
        list[dict]: Returns a list of dictionaries to use in FE.
    """
    # constants for splitting timestamps
    DATE = 0
    TIME = 1
    # holds a list of lists for the total flight information for the trip
    total_flight_list = []
    for flight_offer in flight_dict["data"]:
        flight_list = []
        flight_order_counter = 0

        # each index of the itinerary holds a portion of the trip: an origin -> destination
        for itinerary_index, itinerary in enumerate(flight_offer["itineraries"]):
            # dict is set here to have an individual one for each item in "itineraries"
            individual_flight_dict = {
                "id": int,
                "flight_order_id": int,
                "airline": str,
                "cities": list[str],
                "departure_date": str,
                "departure_time": str,
                "arrival_date": str,
                "arrival_time": str,
                "total_duration": str,
                "total_price": str,
                "one_way": bool,
                "cabin": str,
            }
            individual_flight_dict.setdefault("trip_id", None)

            cities = []
            individual_flight_dict["id"] = int(flight_offer["id"])
            individual_flight_dict["one_way"] = flight_offer["oneWay"]
            individual_flight_dict["flight_order_id"] = flight_order_counter
            flight_order_counter += 1

            # grabbing total duration and total price before going into each segment (which holds the parts of the flights)
            individual_flight_dict["total_duration"] = flight_offer["itineraries"][
                itinerary_index
            ]["duration"]
            individual_flight_dict["total_price"] = float(
                flight_offer["price"]["grandTotal"]
            )
            individual_flight_dict["cabin"] = flight_offer["travelerPricings"][0][
                "fareDetailsBySegment"
            ][0]["cabin"]

            # each index of the segment holds the pieces that make up their portion of the itinerary index
            for index, segment in enumerate(
                flight_offer["itineraries"][itinerary_index]["segments"]
            ):
                individual_flight_dict["airline"] = segment["carrierCode"]
                if index == 0:
                    cities.append(segment["departure"]["iataCode"])
                    # split into date and time instead of combined together
                    departure_timestamp_list = segment["departure"]["at"].split("T")
                    individual_flight_dict["departure_date"] = departure_timestamp_list[
                        DATE
                    ]
                    individual_flight_dict["departure_time"] = departure_timestamp_list[
                        TIME
                    ]

                cities.append(segment["arrival"]["iataCode"])
                if (
                    index
                    != len(flight_offer["itineraries"][itinerary_index]["segments"]) - 1
                ):
                    # print("-->", end="")
                    pass
                else:
                    # split into date and time instead of combined together
                    arrival_timestamp_list = segment["arrival"]["at"].split("T")
                    individual_flight_dict["arrival_date"] = arrival_timestamp_list[
                        DATE
                    ]
                    individual_flight_dict["arrival_time"] = arrival_timestamp_list[
                        TIME
                    ]

            individual_flight_dict["cities"] = cities
            flight_list.append(individual_flight_dict)
        total_flight_list.append(flight_list)

    for flights in total_flight_list:
        print(flights)

    return total_flight_list


def split_hotel_dict(generated_hotel_dict):
    """
    This function splits the returned dict by each hotel, then validates that each hotel fits the
    HotelDict Pydantic model.

    Args:
        generated_hotel_dict (dict): The response from the OpenAI model hotel generation prompt, turned from
        json to Python dictionary.

    Returns:
        list[HotelDict]: A list of the HotelDict instances are returned for FE use.
    """
    hotel_list = []
    for hotel in generated_hotel_dict["hotels"]:
        try:
            hotel_instance = HotelDict.model_validate(hotel)
            hotel_list.append(hotel_instance)
        except ValidationError as e:
            print(f"Validation Error for Stay: {e}")

    return hotel_list


def split_experience_dict(experience_response):
    """
    This function splits up the dictionary given for the FE to show the experiences the OpenAI model generates.

    Args:
        experience_response (dict): This function takes one parameter from the OpenAI resposne when there needed
        to be experiences generated for the user. It is a dictionary of "experiences" that contains a list of experiences.
        Each experience is validated against the ExperienceDict Pydantic model defined at the top of the file.

    Returns:
        list[ExperienceDict]: A list of the validated ExperienceDicts are returned for FE use.
    """
    # this will hold instances of ExperienceDict, so to grab the attributes, must use '.attribute' instead of ["attribute"]
    experience_list = []
    for experience in experience_response["experiences"]:
        try:
            experience_instance = ExperienceDict.model_validate(experience)
            experience_list.append(experience_instance)
        except ValidationError as e:
            print(f"Validation Error for Experienc: {e}")
    # for experience in experience_list:
    #     print(experience.description)
    return experience_list


# takes in a json of the itinerary data and splits to write to pdf for user
# Video: https://www.youtube.com/watch?v=1IYtkkEOuoU
def parse_itinerary_data(itinerary_dict: dict = None) -> str:
    """
    Takes and converts a json file into a Python object in order create nodes for each event
    in the itinerary.
    This uses 'TestingFiles/itin_test_data.json' as a testing file (view to see structure).
    Once the json for the Itinerary is generated, it will get passed here to be used instead of
    the testing file.
    For each type of event, there is a separate html template that must be used. With the use of these
    templates, there is a string variable, 'output_text', which holds all of the output from each
    event and template.
    This will then be returned, and passed into the core template for all the event content.

    Returns:
        output_text (str): Holds all the appeneded and filled-out templates for flights, stays, and experiences.
    """

    # added for testing
    if not itinerary_dict:
        itinerary_dict = {}
        with open("TestingFiles/itin_test_data.json", "r") as file:
            itinerary_dict = json.load(file)

    # this gets appended to for each event in the object.
    output_text: str = ""

    for event in itinerary_dict["itinerary"]:
        if event["type"] == "flight":
            # use flight.html
            output_text += generate_output_text(
                file="flight",
                context={
                    "title": event["title"],
                    "description": event["description"],
                    "date": event["date"],
                    "time": event["time"],
                    "route": event["route"],
                },
            )

        elif event["type"] == "stay":
            # use stay.html
            output_text += generate_output_text(
                file="stay",
                context={
                    "title": event["title"],
                    "name": event["name"],
                    "date": event["date"],
                    "time": event["time"],
                    "address": event["address"],
                    # "link": event["link"],
                },
            )

        elif event["type"] == "experience":
            # use experience.html
            output_text += generate_output_text(
                file="experience",
                context={
                    "title": event["title"],
                    "date": event["date"],
                    "time": event["time"],
                    "address": event["address"],
                    "description": event["description"],
                    "location": event["location"],
                    "cost_per_person": event["cost_per_person"],
                },
            )

    return output_text


def write_json_to_dict(filepath):
    """
    Reads JSON data from a file and returns it as a dictionary.

    Args:
        filepath (str): The path to the JSON file.

    Returns:
        dict or None: Parsed JSON content or None if file is missing or invalid.
    """
    try:
        with open(filepath, "r") as file:
            data = json.load(file)
            return data
    except FileNotFoundError:
        print(f"Error: file not found: {filepath}")
        return None
    except json.JSONDecodeError:
        print(f"Error: Invalid JSON format in: {filepath}")
        return None
