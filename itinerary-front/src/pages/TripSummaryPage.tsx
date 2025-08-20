import api from "../api";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import FormWrapper from "../components/FormWrapper";
import TripSummary from "../components/TripSummary";
import ManualAddButton from "../components/ManualAddButton";

function TripSummaryPage() {
  const navigate = useNavigate();
  const [tripData, setTripData] = useState<Record<string, any> | null>(null);

  const fetchTripSummaryPage = async () => {
    try {
      const response = await api.get("/trip-summary");
      setTripData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("error fetching state", error);
    }
  };

  useEffect(() => {
    fetchTripSummaryPage();
  }, []);

  const handleSubmit = (trip_id: Number, event: React.FormEvent) => {
    event.preventDefault();
    navigate("/flight-options", { state: { trip_id } });
  };

  const skipFlights = (trip_id: number, event: React.FormEvent) => {
    event.preventDefault();
    navigate("/hotels", { state: { trip_id } });
  };

  return (
    <FormWrapper title="Trip Summary">
      {/* <BackButton text="Back MAY TAKE AWAY OPTION FOR BACK HERE" /> */}
      <form>
        {tripData && <TripSummary tripData={tripData} />}
        <button
          type="submit"
          onClick={(event) => tripData && handleSubmit(tripData.id, event)}
          className="button"
        >
          Find Flights
        </button>
        <ManualAddButton
          type="Flights"
          trip_id={tripData && tripData.id}
          navigate_to="/manual-flight"
        />
        <button
          onClick={(event) => {
            tripData && skipFlights(tripData.id, event);
          }}
          className="button"
        >
          Skip Flights
        </button>
      </form>
    </FormWrapper>
  );
}

export default TripSummaryPage;
