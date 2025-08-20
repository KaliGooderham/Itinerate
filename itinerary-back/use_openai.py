"""
use_openai.py

This module interacts with the OpenAI API to generate travel-related content for the Itinerate application.
It supports generating flights, hotels, and local experiences based on user trip data, and helps structure
complete itinerary plans in JSON format.

Key Features:
- Sends customized prompts to OpenAI's GPT models.
- Validates and processes model responses into structured JSON.
- Generates flight search templates, hotel listings, and local activity suggestions.
- Constructs a full travel itinerary from trip data.

"""

from fastapi import FastAPI, Request
from openai import OpenAI
import use_openai
import os
import json
from pydantic import BaseModel
from typing import List, Optional


class TripInformationID(BaseModel):
    id: int
    title: str
    user_id: int
    to_location: str
    from_location: str
    one_way: bool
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


class Hotel(BaseModel):
    trip_id: Optional[int] = None
    hotel_name: str
    hotel_id: str
    star_rating_of_five: float
    rooms_needed: int
    total_cost: float
    amenities: List[str]
    description: str
    url: str
    checkin_datetime: str
    checkout_datetime: str
    nights_staying: int


class Experience(BaseModel):
    experience: str
    description: str
    cost_per_person: float
    location: str
    address: str


# Globals
# OPENAI API KEY HERE
OPENAI_API_KEY = "KEY HERE"
OPENAI_API_URL = "https://api.openai.com/v1/chat/completions"
MODEL = "gpt-3.5-turbo"
ITINERARY_MODEL = "gpt-4"
CURRENCY = "USD"
use_openai.api_key = OPENAI_API_KEY
os.environ["OPENAI_API_KEY"] = OPENAI_API_KEY
client = OpenAI()


# KALITODO: Test and implement
def send_model_prompt(model: str, role_content: str, user_prompt_content: str) -> str:
    """
    Sends a prompt to the OpenAI chat model and returns the model's response content.

    Args:
        model (str): The model name to use for the API request.
        role_content (str): The content for the system message.
        user_prompt_content (str): The content for the user prompt message.

    Returns:
        str: The response message content from the model.
    """
    completion = client.chat.completions.create(
        model=model,
        messages=[
            {
                "role": "system",
                "content": f"{role_content}.",
            },
            {"role": "user", "content": f"{user_prompt_content}"},
        ],
    )
    return completion.choices[0].message.content


def ensure_valid_json(answer: str) -> dict:
    """
    Attempts to parse a string into JSON format and save it to a file.

    Args:
        answer (str): The string to parse as JSON.

    Returns:
        dict or None: The parsed dictionary if valid JSON, otherwise None.
    """
    try:
        parsed_answer = json.loads(answer)
        # with open("TestingFiles/itinerary_data.json", "w") as file:
        #     json.dump(parsed_answer, file, indent=4)

        return parsed_answer
    except json.JSONDecodeError:
        print("Error: OpenAI response is not valid JSON.")
        return None


def generate_experiences(location, activities, start_date, end_date):
    """
    Uses OpenAI to generate a list of experiences for a specific location and time range.

    Args:
        location (str): The location to find experiences near.
        activities (List[str]): List of preferred activity types.
        start_date (str): Start date of the time window.
        end_date (str): End date of the time window.

    Returns:
        dict or None: Parsed JSON data of generated experiences, or None on failure.
    """
    NUM_EXPERIENCES = 10
    JSON_FORMAT = "{'experiences': [{'experience': '', 'description': '', 'cost_per_person': '', 'location': '', 'address': ''}]}"
    LOCATION = location
    ACTIVITIES = activities
    START_DATE = start_date
    END_DATE = end_date

    print("Generating Experiences...")

    completion = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": "give only requested json back with no extra info",
            },
            {
                "role": "user",
                "content": f"give {NUM_EXPERIENCES} experiences near {LOCATION} that are for those who like {ACTIVITIES} between {START_DATE} and {END_DATE} in json format with cost as float and {CURRENCY}: {JSON_FORMAT}",
            },
        ],
    )
    answer = completion.choices[0].message.content

    return ensure_valid_json(answer)


def generate_hotel_options(adults, children, trip_type, to_location):
    """
    Uses OpenAI to generate hotel options for a given trip context.

    Args:
        adults (int): Number of adults traveling.
        children (int): Number of children traveling.
        trip_type (str): Type of the trip (e.g., "leisure", "business").
        to_location (str): Destination location.

    Returns:
        dict or None: Parsed JSON data of generated hotels, or None on failure.
    """
    print("Generating Hotels...")
    NUM_HOTELS_TO_LIST = 2
    JSON_KEYS = "name, rating, review_count, price_per_night, description, link, address, dist_from_airport (in km), amenities, checkout_time, checkin_time"
    TO_LOCATION = to_location
    ADULTS_COMING = adults
    CHILDREN_COMING = children
    TRIP_TYPE = trip_type

    request_content = (
        f"list {NUM_HOTELS_TO_LIST} hotels around {TO_LOCATION} for {ADULTS_COMING} adults, {CHILDREN_COMING} kids, going on a {TRIP_TYPE} trip."
        f"Return list of hotels w/ usable links and prices in {CURRENCY} in json with keys: {JSON_KEYS}, and ensure 'link' is a direct, and working link"
        f"to the hotel's official site or a trust booking platform (booking.com, expedia, marriott.com)."
        f"do not use placeholders or non-working URLs"
    )

    completion = client.chat.completions.create(
        model=MODEL,
        messages=[
            {"role": "system", "content": "give only json back no extra info"},
            {"role": "user", "content": f"{request_content}"},
        ],
    )
    answer = completion.choices[0].message.content

    return ensure_valid_json(answer)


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


# should probably be in split functions?
def dict_to_json(dict, filename: str):
    """
    Writes a Python dictionary to a specified JSON file.

    Args:
        dict (dict): The dictionary to serialize.
        filename (str): The filename to write to.
    """
    with open(filename, "w") as file:
        json.dump(dict, file, indent=4)


# To implement in the future: one-way, round-trip, and multi-city flights (would have to be added to DB)
# For now, just assume the flight is round-trip, and will take in an origin and destination
def generate_flight_post_request(trip_info: TripInformationID):
    """
    Generates a JSON-formatted flight search request from trip information using OpenAI.

    Args:
        trip_info (TripInformationID): The trip's structured data.

    Returns:
        dict or None: The JSON flight search request or None if generation fails.
    """
    departure_str = (
        f"flight from {trip_info.from_location} "
        f"to {trip_info.to_location}"
        f"with {trip_info.adults_coming} adults and {trip_info.children_coming} kids "
        f"departing on {trip_info.departure_date}"
    )
    print(f"DEPART: {departure_str}")

    return_str = (
        f"flight from {trip_info.to_location}"
        f"to {trip_info.from_location}"
        f"with {trip_info.adults_coming} adults and {trip_info.children_coming} kids "
        f"departing on {trip_info.return_date}"
    )
    print(f"RETURN: {return_str}")

    flight_api_model = write_json_to_dict("JsonModels/flight_model.json")
    completion = client.chat.completions.create(
        model=MODEL,
        messages=[
            {
                "role": "system",
                "content": "Give only the required json back without any extra info.",
            },
            {
                "role": "user",
                "content": f"use {json.dumps(flight_api_model, indent=4)} to edit and create a list to have a POST request for each {departure_str} and {return_str} and to keep the user around a total budget(including stay and experiences) between {trip_info.budget_min} andn {trip_info.budget_max}.",
            },
        ],
    )
    answer = completion.choices[0].message.content

    return ensure_valid_json(answer)


def create_itinerary_json(user_data, example_json):
    """
    Builds a complete travel itinerary JSON using structured trip data and an example format.

    Args:
        user_data (str): Raw trip data as JSON string.
        example_json (str): Example JSON to guide formatting.

    Returns:
        dict or None: Parsed JSON structure of the final itinerary or None if generation fails.
    """
    print("Generating Itinerary...")

    request_content = (
        f"You are a travel planning assistant. You will be given structured JSON containing a trip's details: flights, hotel stays, and experiences."
        f""
        f"Your job is to return a new JSON itinerary in the following format:"
        f'Each item must include a "type" key with a value of either "flight", "stay", or "experience". The items should be ordered chronologically and include a human-readable title and structured fields. All date and time fields must be respected — do not place a hotel check-out after a return flight.'
        f""
        f"### Rules:"
        f"- Sort entries by `date` and `time`"
        f"- Use the `type` key for each item"
        f"- `flights` must show route and airline, and there should be a 'deparutre' and 'arrival' section for each flight"
        f"- `stays` should include check-in and check-out times properly relative to flights"
        f"- `experiences` should include a title, description, location, and time"
        f"- DO NOT include placeholders — fill with real content from the data"
        f"- DO NOT invent extra flights or hotels unless asked"
        f"- Ensure all times make chronological sense."
        f'Return only the final JSON structure under the key "itinerary". Do not include explanation text. and do not copy and paste the format json example_json.'
        f"this is to be used to tailor to the specifics of the given trip data."
        f"### Format:"
        f"{example_json}"
        f"Here is the trip data:"
        f"{user_data}"
    )

    completion = client.chat.completions.create(
        model=ITINERARY_MODEL,
        messages=[
            {
                "role": "system",
                "content": "You are a helpful travel planner assistant.",
            },
            {"role": "user", "content": f"{request_content}"},
        ],
    )
    answer = completion.choices[0].message.content
    print(answer)
    return ensure_valid_json(answer)
