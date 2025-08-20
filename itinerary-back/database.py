from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.exc import OperationalError
import time
from dotenv import load_dotenv
import os

# DOCKERCHANGE: use with docker
URL_DATABASE = "mysql+pymysql://user:password@db:3306/mydb" 




for i in range(10):
    try:
        engine = create_engine(URL_DATABASE)
        connection = engine.connect()
        print("Connected to the database")
        connection.close()
        break
    except OperationalError as e:
        print(f"Waiting for database... attempt {i + 1}/10: {e}")
        time.sleep(3)
else:
    raise Exception("Could not connect to the database after multiple attempts")

engine = create_engine(URL_DATABASE)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()
