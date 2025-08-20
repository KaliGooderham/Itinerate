# backend/Dockerfile
FROM arm64v8/python:3.11-slim-bullseye

WORKDIR /app
COPY . .

RUN pip install --no-cache-dir -r requirements.txt

RUN apt-get update && apt-get install -y \
    wkhtmltopdf

RUN mv /usr/bin/wkhtmltopdf /usr/local/bin/wkhtmltopdf

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]

# docker run -v ~/.aws:/root/.aws -it 5fe3547b0a61
