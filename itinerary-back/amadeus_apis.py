from amadeus import Client
import requests
import json

"""This module handles interaction with the Amadeus travel API to retrieve flight offers.
It includes functionality to obtain an OAuth2 access token and to fetch flight offers
based on user-defined search parameters.
"""

# API ID AND SECRET
client_id = "ID HERE"
client_secret = "SECRET HERE"
access_token = ""

amadeus = Client(client_id=client_id, client_secret=client_secret)


def get_flights(access_token: str, data):
    """Fetches flight offers from the Amadeus API using the provided access token and request data.

    Args:
        access_token (str): The OAuth2 bearer token for authenticating the API request.
        data (dict): A dictionary of parameters to send in the POST request to define the search criteria.

    Returns:
        dict: The JSON response from the API if the request is successful.

    Side Effects:
    - Writes the response JSON to a file named 'flight_info.json'.
    - Prints success or error messages to stdout.
    """

    endpoint_url = "https://test.api.amadeus.com/v2/shopping/flight-offers"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }
    response = requests.post(
        endpoint_url, headers=headers, data=json.dumps(data, indent=4)
    )
    if response.status_code == 200:
        print("Request successful.")
        # with open("flight_info.json", "w") as f:
        #     json.dump(response.json(), f, indent=4)
        return response.json()

    else:
        print(f"Error: {response.status_code} - {response.text}")


def get_access_token(data):
    """
    Obtains an OAuth2 access token from the Amadeus API using client credentials.
    On successful authentication, it calls the get_flights function.

    Args:
        data (dict): Parameters to be passed to the get_flights function after authentication.

    Returns:
        dict: The response from the get_flights function, which includes available flight offers.

    Side Effects:
        - Prints success or error messages to stdout.
        - Exits the program on failure.
    """
    url = "https://test.api.amadeus.com/v1/security/oauth2/token"
    payload = {
        "grant_type": "client_credentials",
        "client_id": client_id,
        "client_secret": client_secret,
    }
    headers = {"Content-Type": "application/x-www-form-urlencoded"}

    response = requests.post(url, headers=headers, data=payload)

    if response.status_code == 200:
        access_token = response.json()["access_token"]
        print("Access token obtained successfully.")
        return get_flights(access_token, data)
    else:
        print(f"Error obtaining access token: {response.status_code} - {response.text}")
        exit()
