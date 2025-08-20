import api from "../../api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Props {
  flightData: Record<string, any>;
  shortened?: boolean;
  fetchTripInformation?: () => void;
  trip_id: number;
}
function FlightSummary({
  flightData,
  shortened,
  fetchTripInformation,
  trip_id,
}: Props) {
  const navigate = useNavigate();
  const callDeleteFlight = async (trip_id: number, flight_order_id: number) => {
    console.log(`trip_id: ${trip_id}\nflight_order_id: ${flight_order_id}`);
    try {
      const response = await api.delete("/flight-delete", {
        params: { trip_id, flight_order_id },
      });
    } catch (error) {
      console.error(`Error deleting flight: ${error}`);
    }
    // re-fetching trip information to update the page information
    fetchTripInformation && fetchTripInformation();
  };
  return (
    <form>
      {flightData &&
        flightData.map((flight: Record<string, any>) => (
          <div className="node parent_delete flight_node" key={`${flight.id}`}>
            <div>
              <div className="underline flex space_between">
                <div>
                  <li>Airline: {flight.airline}</li>
                  <div className="flex">
                    {flight.cities.map((city: string, index: number) => (
                      <div key={`${flight.id}.${city}`}>
                        {index < flight.cities.length - 1 ? (
                          <li>
                            {city}--&gt; <span className="arrow-right"></span>
                          </li>
                        ) : (
                          <li> {city}</li>
                        )}{" "}
                      </div>
                    ))}
                  </div>
                </div>

                {fetchTripInformation && (
                  <button
                    onClick={() => {
                      callDeleteFlight(flight.trip_id, flight.flight_order_id);
                    }}
                    type="button"
                    className="delete"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="24px"
                      viewBox="0 -960 960 960"
                      width="24px"
                      fill="#e3e3e3"
                    >
                      <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm80-160h80v-360h-80v360Zm160 0h80v-360h-80v360Z" />
                    </svg>
                  </button>
                )}
              </div>

              <div className="underline">
                <span>Departure</span>
                <li>Date: {flight.departure_date}</li>
                <li>Time: {flight.departure_time}</li>
              </div>
              <div className="underline">
                <span>Arrival</span>
                <li>Date: {flight.arrival_date}</li>
                <li>Time: {flight.arrival_time}</li>
              </div>

              <li>Total Duration: {flight.total_duration}</li>
              {!shortened && (
                <div>
                  {/* <li>Cabin: {flight.cabin}</li> */}
                  {/* <li>One Way: {String(flight.one_way)}</li> */}
                </div>
              )}
            </div>
          </div>
        ))}
      {/* <p>Add More Flights</p>
      <button
        onClick={() => {
          navigate("/flight-options", { state: { trip_id } });
        }}
      >
        Find Flights ISSUE HERE
      </button> */}
      {/* {flightData && <li>Total Price: ${flightData[0].total_price}</li>} */}
    </form>
  );
}

export default FlightSummary;
