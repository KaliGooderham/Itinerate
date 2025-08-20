# https://html-online.com/
import pdfkit
import jinja2
from datetime import datetime
import os
from pathlib import Path
import boto3
from io import BytesIO
from botocore.exceptions import ClientError
from PyPDF2 import PdfReader
from fastapi.responses import StreamingResponse
from fastapi import HTTPException
import botocore.exceptions

"""
This script is going to include generation of the itinerary as a pdf for the user to export.
"""

CURRENT_LOCATION = Path(__file__).parent.absolute()
GENERATED_PDF_LOCATION = ""
BUCKET = "itinerate-pdfs"

s3_client = boto3.client("s3")
s3_resource = boto3.resource("s3")

response = s3_client.list_buckets()
# for bucket in response["Buckets"]:
#     print(bucket)

response = s3_client.list_objects_v2(Bucket=BUCKET)
# objects = response.get("Contents", [])
# print(objects)

# downloading file from bucket
# s3_client.download_file(
#     Bucket="itinerate-pdfs", Key="test.pdf", Filename="test_download.pdf"
# )
# s3_client.dow

# writing file to bucket
# pdf must be 'rb' since binary file
# with open(
#     "/Users/kalig/Desktop/fullstack_testing/Itinerate/itinerary-back/scripts/generate_itinerary/tmp/testing_itinerary.pdf",
#     "rb",
# ) as data:
#     s3_resource.Bucket("itinerate-pdfs").put_object(Key="test.pdf", Body=data)


# the point of doing this is because we don't want this to be running if unless it is the main
# file being executed. This does not let the program run if it is imported somewhere else as a module.
# when the script is imported somewhere else, __name__ is set to something that isn't __main__, therefore
# the program won't automatically run.
# __name__, if not directly and set to '__main__', is set to the name of the file before the .py.


def push_to_bucket(pdf_buffer: BytesIO, pdf_name: str) -> bool:
    """
    Pushes up a PDF that is already of type 'BytesIO' to AWS bucket.

    Args:
        pdf_buffer (BytesIO): Since a PDF is a binary file, it must be read into BytesIO, since it deals with
        handling binary data as a file-like object.

        pdf_name (str): Name of the PDF getting created - this will also be the 'Key' of the file inside the bucket.

    Returns:
        bool: Returns 'True' if the file was uploaded, returns 'False' if there was an error somewhere.
    """
    try:
        s3_client.upload_fileobj(
            Fileobj=pdf_buffer, Bucket=BUCKET, Key=f"{pdf_name}.pdf"
        )
        print(f"--- PDF Uploaded ---\nBucket: {BUCKET} \nKey: {pdf_name}.pdf")
        return True
    except ClientError as e:
        print(f"Issue pushing PDF up to AWS: {e}")
        return False


def generate_output_text(file: str, context: dir):
    # template is stored in this current directory
    # print(os.getcwd())
    template_loader = jinja2.FileSystemLoader("modules/itinerary")
    # print("eyah")
    template_env = jinja2.Environment(loader=template_loader)
    template = template_env.get_template(f"{file}.html")
    output_text = template.render(context)
    return output_text


# could create a Pydantic model to pass in here...
def roundtrip_pdf_generation(
    passed_dict: dict,
    pdf_name: str,
    output_text: str,
    pdf_location: str = None,
    push_pdf: bool = True,
):
    """
    Generates a PDF representation of a round-trip trip for the user's convienience.

    Args:
        ---
        passed_dict (dict): A dictionary containing all the relavant data for the PDF, such as trip details,
        flight information, stay information, and experience information.

        pdf_name (str): A string which contains the name of the desired PDF - no need to add '.pdf' at the end.

        pdf_location (str) <-- OPTIONAL (default as None): A string containing the location of where the PDF will be generated - omit the '/' at the very end.


    Returns:
        ---
        A PDF as a string literal is returned, so

    Example Usage:
        ---
        roundtrip_pdf_generation (
            passed_dict={
                "from_location": "Madrid, Spain",
                "to_location": "Chicago, IL",
                "departure_date": "04-05-2025",
                "return_date": "04-19-2025",
            },
            pdf_name="trip_itinerary",
            pdf_location="folder/subfolder",
        )

    """

    context = {
        "title": passed_dict["title"],
        "from_location": passed_dict["from_location"],
        "to_location": passed_dict["to_location"],
        "departure_date": passed_dict["departure_date"],
        "return_date": passed_dict["return_date"],
        "content": output_text,
    }

    # template is stored in this current directory
    template_loader = jinja2.FileSystemLoader(CURRENT_LOCATION)
    template_env = jinja2.Environment(loader=template_loader)
    template = template_env.get_template("roundtrip_template.html")
    output_text = template.render(context)
    print(os.getcwd())
    config = pdfkit.configuration(wkhtmltopdf="/usr/local/bin/wkhtmltopdf") 

    if pdf_location:
        print(f"Generating PDF...\nName: '{pdf_name}.pdf' \nLocation: {pdf_location}")
        pdfkit.from_string(
            output_text, f"{pdf_location}/{pdf_name}.pdf", configuration=config
        )
    elif push_pdf:
        print("Generating and pushing PDF to AWS Bucket...")
        pdf_buffer = BytesIO(pdfkit.from_string(output_text, configuration=config))
        pdf_pushed = push_to_bucket(pdf_buffer=pdf_buffer, pdf_name=pdf_name)

        return_dict = {"pdf_pushed": pdf_pushed, "bucket": BUCKET, "key": pdf_name}
        return return_dict
        # print(pdf_buffer.getvalue())


def pull_from_bucket(key: str, bucket: str = BUCKET):
    try:
        resposne = s3_client.get_object(Bucket=bucket, Key=key)
        pdf_file = resposne["Body"].read()
    except botocore.exceptions.ClientError as e:
        if e.response["Error"]["Code"] == "NoSuchKey":
            print("No such key in bucket.")
            raise HTTPException(status_code=404, detail="No such key in bucket.")
    # reader = PdfReader(BytesIO(pdf_file))
    # for page in reader.pages:
    #     print(f"text: {page.extract_text()}")
    return StreamingResponse(
        BytesIO(pdf_file),
        media_type="application/pdf",
        headers={"Content-Disposition": f"inline; filename={key}"},
    )
