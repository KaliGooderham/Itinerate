# Backend Notes

## Creating and Using the venv (MacOS)

python -m venv venv
./venv/bin/activate
source venv/bin/activate

Created requirements.txt
`pip install -r ./requirements.txt`

http://localhost:8000/docs holds the get/post requests
If you are getting a 404, check there.
If it doesn't show, you can `uvicorn main:app --reload` to try to restart

While in itinerary-back, do `python ./main.py` to run the backend (port 8000 is specified)
