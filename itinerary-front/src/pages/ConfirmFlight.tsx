import { useLocation } from "react-router-dom";
import FormWrapper from "../components/FormWrapper";
import api from "../api";
import { useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import FlightSummary from "../components/FlightSummary";

// TODO: Figure out what information to display here, then add a button to confirm and add the flight to the database
// with the flight information, user_id, and trip_id
// the dictionary will have to have added values for the airline, oneway, num_connecting_flights, cabin, city_iatas
function ConfirmFlight() {
  const location = useLocation();
  const selected_flight = location.state?.selected_flight || {};
  const trip_id = location.state?.trip_id || -1;
  const DEPARTURE = 0;
  const RETURN = 1;
  const navigate = useNavigate();

  // TODO: figure out how to make this POST request without it giving a 422
  const handleConfirmFlightSelection = async () => {
    const flight_list = [];
    // setting the trip_id for all selected flights
    for (let flight = 0; flight < selected_flight.length; flight++) {
      selected_flight[flight].trip_id = trip_id;
      const dict = {
        id: selected_flight[flight].id,
        trip_id: selected_flight[flight].trip_id,
        flight_order_id: selected_flight[flight].flight_order_id,
        departure_date: selected_flight[flight].departure_date,
        departure_time: selected_flight[flight].departure_time,
        arrival_date: selected_flight[flight].arrival_date,
        arrival_time: selected_flight[flight].arrival_time,
        airline: selected_flight[flight].airline,
        cities: selected_flight[flight].cities,
        one_way: selected_flight[flight].one_way,
        total_duration: selected_flight[flight].total_duration,
        total_price: selected_flight[flight].total_price,
        cabin: selected_flight[flight].cabin,
      };
      flight_list.push(dict);
    }
    try {
      const response = await api.post("/confirm-flight", flight_list);
      response.data.message &&
        console.log("Flight confirmed and created in db.");
      // navigate("/confirm-flight", { state: { selected_flight, trip_id } });
      navigate("/hotels", { state: { trip_id } });
    } catch (error) {
      console.error("Error adding flight.");
      // TODO: TAKE THIS OUT LATER - ONLY USED FOR TESTING. Normally would not want to move on after not adding flight to database...
      navigate("/hotels", { state: { trip_id } });
    }
  };

  return (
    <div className="flex center_content">
      <div title="Flight Summary" className="width">
        <div>
          <h2>Flight Summary</h2>
          <BackButton text="Back"></BackButton>

          {/* <p>Trip ID: {trip_id}</p> */}
          <FlightSummary flightData={selected_flight} trip_id={trip_id} />
          <div className="text_align_right">
            <button
              onClick={() => {
                handleConfirmFlightSelection();
              }}
            >
              Confirm Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmFlight;
