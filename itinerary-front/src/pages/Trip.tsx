import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import FormWrapper from "../components/FormWrapper";
import api from "../api";
import TripSummary from "../components/TripSummary";
import FlightSummary from "../components/FlightSummary";
import ManualAddButton from "../components/ManualAddButton";
import NavigationButton from "../components/Buttons/NavigationButton";
import StaySummary from "../components/StaySummary/StaySummary";
import ExperiencesSummary from "./ExperiencesSummary";
import ItineraryGeneration from "../components/ItineraryGeneration/ItineraryGeneration";
// import ViewPDF from "../components/PDFViewer/viewPDF";

function Trip() {
  const navigate = useNavigate();
  let params = useParams();
  const trip_id = params.trip_id;
  const [tripData, setTripData] = useState<Record<string, any> | null>(null);
  const [flightData, setFlightData] = useState<Record<string, any> | null>(
    null
  );
  const [hotelData, setHotelData] = useState<Record<string, any> | null>(null);
  const [experienceData, setExperienceData] = useState<Record<
    string,
    any
  > | null>(null);
  const [itineraryData, setItineraryData] = useState<Record<
    string,
    any
  > | null>(null);
  const [pdf_url, setPdfUrl] = useState<string | null>(null);
  const [pdf_url_boolean, setPdfUrlBoolean] = useState<boolean>(false);
  const is_mounted_ref = useRef(false);
  const [loading, setLoading] = useState(false);

  const fetchTripInformation = async () => {
    try {
      const response = await api.get(`/trip/${trip_id}`);
      setTripData(response.data.trip);
      setFlightData(response.data.flights);
      setHotelData(response.data.stays);
      setExperienceData(response.data.experiences);
      setItineraryData(response.data.itinerary);
    } catch (error) {
      console.error(`Cannot fetch trip information: ${error}`);
    }
  };

  useEffect(() => {
    fetchTripInformation();
  }, []);

  const fetch_itinerary = async () => {
    if (!itineraryData) return;
    if (!itineraryData.key) return;
    try {
      const response = await api.get(
        `/fetch-itinerary/${trip_id}/${itineraryData.bucket}/${itineraryData.key}`,
        { responseType: "blob" }
      );
      const file = new Blob([response.data], { type: "application/pdf" });
      const file_url = URL.createObjectURL(file);
      setPdfUrl(file_url);
    } catch (error) {
      console.error(`There was an error fetching the itinerary: ${error}`);
    }
  };

  const openPDF = (pdf_url: string) => {
    window.open(pdf_url);
  };

  useEffect(() => {
    // is_mounted_ref.current && fetch_itinerary();
    fetch_itinerary();
  }, [itineraryData]);

  // opening the PDF when it is sure that it is generated
  useEffect(() => {
    if (pdf_url_boolean && pdf_url) {
      console.log("generated...");
      setLoading(false);
      openPDF(pdf_url);

      // reset only AFTER action completes
      setPdfUrlBoolean(false);
    }
  }, [pdf_url_boolean, pdf_url]);

  return (
    <div className="flex center_content">
      <div className="width">
        <h1>Trip Details</h1>
        <NavigationButton
          text="Back"
          className="back_button"
          endpoint="/trips"
        />
        <div>
          {tripData && <TripSummary tripData={tripData} />}
          <h3>Flights</h3>

          {flightData && flightData.length > 0 ? (
            <div>
              <FlightSummary
                flightData={flightData}
                fetchTripInformation={fetchTripInformation}
                trip_id={Number(trip_id)}
              />
              <div className="node">
                {" "}
                <p className="bold">Add More Flights</p>
                <button
                  onClick={() => {
                    navigate("/flight-options", { state: { trip_id } });
                  }}
                  className="button"
                >
                  Find Flights
                </button>
                <ManualAddButton
                  type="Flights"
                  trip_id={Number(trip_id)}
                  navigate_to="/manual-flight"
                />
              </div>
            </div>
          ) : (
            <div className="node">
              <p className="bold">No Flights Added Yet</p>
              <button
                onClick={() => {
                  navigate("/flight-options", { state: { trip_id } });
                }}
                className="button"
              >
                Find Flights
              </button>
              <ManualAddButton
                type="Flights"
                trip_id={Number(trip_id)}
                navigate_to="/manual-flight"
              />
            </div>
          )}

          <h3>Stays</h3>
          {hotelData && hotelData.length > 0 ? (
            <StaySummary
              hotelData={hotelData}
              fetchTripInformation={fetchTripInformation}
            />
          ) : (
            <div className="node">
              <p className="bold">No Hotels Added Yet</p>
              <button
                onClick={() => {
                  navigate("/hotel-options", { state: { trip_id } });
                }}
                className="button"
              >
                Find Hotel
              </button>
              <ManualAddButton
                type="Hotels"
                trip_id={Number(trip_id)}
                navigate_to="/manual-stays"
              />
            </div>
          )}
          <h3>Experiences</h3>
          {experienceData ? (
            <div>
              <ExperiencesSummary
                experience_data={experienceData}
                fetchTripInformation={fetchTripInformation}
                trip_id={Number(trip_id)}
              />
              <div className="node">
                <p className="bold">Add Experiences</p>
                <div className="">
                  <button
                    onClick={() => {
                      navigate(`/experience-options/${trip_id}`, {
                        state: { trip_id },
                      });
                    }}
                    className="button"
                  >
                    Find Experiences
                  </button>

                  <ManualAddButton
                    type="Experiences"
                    trip_id={Number(trip_id)}
                    navigate_to={`/manual-experience/${trip_id}`}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="node">
              <p className="bold">No Experiences Added Yet</p>
              <button
                onClick={() => {
                  navigate(`/experience-options/${trip_id}`, {
                    state: { trip_id },
                  });
                }}
                className="button"
              >
                Find Experiences
              </button>
              <ManualAddButton
                type="Experiences"
                trip_id={Number(trip_id)}
                navigate_to={`/manual-experience/${trip_id}`}
              />
            </div>
          )}
        </div>
        <h3>Itinerary</h3>

        <div className="node">
          <div className="flex">
            <ItineraryGeneration
              loading={loading}
              setLoading={setLoading}
              fetchTripInfo={fetchTripInformation}
              setPdfUrlBoolean={setPdfUrlBoolean}
            />
            <button
              onClick={() => {
                pdf_url ? openPDF(pdf_url) : alert("Generate itinerary first.");
              }}
              className="button"
            >
              View Itinerary
            </button>
            {loading && <div>Generating Itinerary...</div>}
          </div>
        </div>

        {/* {pdf_url && <ViewPDF pdf_url={pdf_url} />} */}
      </div>
    </div>
  );
}

export default Trip;
