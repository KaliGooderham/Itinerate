# Itinerate

## Description

An AI-assisted application which will help to create itineraries for trips by creating easy access to specific flights, hotels, and experience information.

## About this Project

This project came from me trying to plan my graduation trip to Europe, and realizing that planning trips is insanely time-consuming: especially for someone doing it all themselves for the first time. When looking online and using ChatGPT to help plan, I realized there was not a solid tool thath could do it all - which is where Itinerate comes in.

This was my first time using the vast majority of these technologies: I had not done too much HTML and CSS for a few years, I am proficient in Python but had only seen a bit of backend work with FastAPI, and I did not know much about REST APIs or HTTP requests at all. I had never touched React, I had barely touched Javascript, let alone Typescript. I understood basic database concepts such as primary and foreign keys, tables, fields, records, etc., but had never used it in a real application. I had used Docker, but not too much and it was a concept that was still very confusing to me. I had heard plenty of AWS, but had never used it or really knew what it could do.

I am very proud to say that, for a first project, I learned an incredible starting amount for all these technologies, and I have a much better understanding of the work that goes in to building a site or applications with so many tasks.

## Technologies

**Frontend**: React with Typescript & CSS

**Backend**: Python with FastAPI

**Database**: MySQL

**Containerzation**: Docker

**APIs/Credentials**: Google Places, Amadeus Open Flight Search, OpenAI, AWS S3

## Requirements

You will need an AWS account with credentials stored in ~./aws in order for anything regarding the PDF generation to work, and/or if you want the container to work. AWS S3 buckets are used to store itinerary PDFs generated, hence this requirement.

This application was created on MacOS, which is Linux-based. This means that file path issues and potentially other issues could arise when using a Windows machine. It is highly encouraged to run this using the Docker containers, as development can still be done locally with live updates to the application, due to the `itinerary-front` and `itinerary-back` folders being volume-mounted into their corresponding containers.

API keys for Google Places API, Amadeus Open Flight Search API, and the OpenAI API are necessary as well.

The locations for these are:

1. mySQL URL: database.py
2. Google Places: index.html
3. Amadeus Open Flight Search: amadeus_apis.py
4. OpenAI: use_openai.py

## Running Locally

Create a Python venv in `itinerary-back` and install `requirements.txt`.

AWS credentials in `~./aws` are necessary for PDF generation pushing/pulling from AWS S3 buckets.

`Cd` into `itinerary-frontend` and use the command `npm run dev`. This will get the frontend up-and-running.

For the backend, `cd` into `itinerary-backend` and run `uvicorn main:app --reload`, which will get the backend running.

For the database, ensure that your MySQL database is running, and if connected correctly, this should work. The connection is created in `database.py`.

## Running With the Container

If wanting to run within a container, search inside the repository for DOCKERCHANGE, where there will be specific changes made for using it.
By default, the URL is `http://localhost:3000`.

The main changes that need to be made are in `database.py`, where the URL for the database is set. The one given is the one which can be used with Docker, but this can be overwritten to connect to a local database.

Inside `main.py`, there is a `origins` declaration for where the backend can be seen/hosted. Since the default port is `3000`, this is reflect here. This can be changed to a different port based on user needs. If this does get changed, other changes will need to be made in the `docker-compose.yml` as well as the `itinerary-back/Dockerfile`.

After the repository is cloned down, open a terminal at the root level, "Itinerate", and use the command `docker compose up --build`. This is going to build the images and run the containers in one command.
There is no need to create or use the venv when using these containers, since the backend is using a Python base image and installs all packages given inside the `requirements.txt`.
If the containers are already created, the only necessary thing to do is run `docker compose up`. On your `localhost:<port>`, the app will be running correctly if all the API keys are set.

## How it Works

The user will select to create a new trip, and is prompted about some basic trip information, such as getting location information, dates, trip type (solo, couple, friends, family), number of people coming, activities they like to partake in, a budget, and a title for the trip. When submitted, the information is sent to the database.

Next, the user has the option to find/generate flights, manually enter a flight, or skip adding a flight. If the user generates flights, the information is generated with the Amadeus Open Flight Search API, formatted with an OpenAI model, and shown to the user. The user can pick their pair of flights (as this is only available for roundtrip flights at this point), and confirm. This information is then send to the database and saved.

The user is next given the same options for hotels/stays: generate, manually add, or skip. Due to the Amadeus Hotel Search API not having much information in a testing environment, gpt-4.0 is used with a prompt to get hotel inforamtion. The model gives back a `json`, which is turned into a Python object and parsed to extract the information and show to the user.

Once the user selects and confirms a stay, experiences are generated the same way: with the OpenAI model. The response is again in `json` format, and it is parsed, turned into a Python object, and shown to the user as a list of experiences. The user can pick as many as desired, and can always go and add more.

Once all this information has been stored, the user can generate an itinerary, powered by gpt-4.0. The system gets all the user's trip information, feeding it to AI model to get what are essentially "nodes" for the itinerary. Each "node" is categorized by 'flight', 'stay', or 'experience', and are all put together in one large itinerary PDF. The information gets sent to the AI model, which gives back a `json`, which gets turned into a Python object. The information is then sent into corresponding HTML templates, to create the "nodes". The "nodes" are then all put together in the main itinerary template, and turned from an HTML file into a PDF. Once the PDF is done generating, the user views it in another tab, where they are able to export it and send it to others. These PDFs can be fetched later, as the application is set up with an AWS S3 bucket, where a unique key is made for each PDF, and pushed to one bucket. The key for the PDF is stored under the user's ID and their trip ID, and if a new PDF is created under the same user and trip ID, it simply replaces the old one.

Other small features include the use of a `Location Autocomplete` component, as well as a dark mode which is easily toggled on/off within the menu.

## What's Next?

- Actual 'Loading...' screens between when information is being loaded
- Incorporating budget into the prompts and figuring out how to suggest certain flights/hotels/experiences in order to fit within said budget
- Some kind of API for getting pictures for the locations the user is going to (in the `/trips` section)
- Adding in option for one-way trips and multi-city
- Adding links to the generated experiences
- Changing the folder structure to split up files more

## Seeing the Application in Action

[See a Demo](https://youtu.be/TpTif3Z_Svw)

<img width="974" alt="image" src="https://github.com/user-attachments/assets/365c8d5d-317c-4431-aaa0-7d4ea9d8ec4c" />
