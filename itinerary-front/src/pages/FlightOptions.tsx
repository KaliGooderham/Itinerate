import { useEffect } from "react";
import api from "../api";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../components/AuthContent/AuthContent";
import { useState } from "react";
import FormWrapper from "../components/FormWrapper";
import BackButton from "../components/BackButton";
function FlightOptions() {
  const location = useLocation();
  const trip_id = location.state?.trip_id || {};
  const navigate = useNavigate();
  const DEPARTURE_FLIGHT = 0;
  const RETURN_FLIGHT = 1;

  // ADD USESTATE TYPE: should be type or null
  const [trip_data, setTripData] = useState<Record<string, any> | null>(null);
  const [selected_flight, setSelectedFlight] = useState<Record<
    string,
    any
  > | null>(null);

  // POST request for generating the flight options
  // TODO: Later on, this should include an option for one-way, roundtrip, multi-city
  // FOR NOW: only round-trip
  const generateFlightInfo = async (trip_id: number) => {
    console.log(trip_id);
    try {
      const response = await api.post("/flight-options", { trip_id });
      setTripData(response.data);
      console.log("tripdata");
      console.log(response.data);
    } catch (error) {
      console.error(`Error generating flight information: ${error}`);
    }
  };

  useEffect(() => {
    if (localStorage.getItem("flight_options_generated")) {
      const flight_options = localStorage.getItem("flight_options");
      // console.log(flight_options);
      if (flight_options) {
        console.log("Trip/Flight Data already exists in localStorage.");
        setTripData(JSON.parse(flight_options));
      }
    } else {
      generateFlightInfo(trip_id);
    }
  }, []);

  useEffect(() => {
    if (trip_data && !localStorage.getItem("flight_options_generated")) {
      console.log("Trip data being added to local storage...");
      localStorage.setItem("flight_options", JSON.stringify(trip_data));
      localStorage.setItem("flight_options_generated", "true");
    }
  }, [trip_data]); // Runs when selected_flight updates

  useEffect(() => {
    if (selected_flight) {
      console.log("Navigating with selected flight:", selected_flight);
      navigate("/confirm-flight", { state: { selected_flight, trip_id } });
    }
  }, [selected_flight]); // Runs when selected_flight updates

  const handleSelectFlight = (flight: Record<string, any>) => {
    console.log(flight[0].total_price);
    setSelectedFlight(flight);
    // useEffect is called when selected_flight is updated, since useStates are asyncronous
  };

  return (
    <div className="flex center_content">
      <div className="width">
        <h2>Flight Options</h2>
        <BackButton text="Back" />
        {/* KALITODO: PUT BELOW INFORMATION WITHIN A SEPARATE COMPONENT? */}
        {/* {trip_data && <FlightSummary flightData={trip_data} />} */}
        {trip_data ? (
          trip_data.map((flight: Record<string, any>) => (
            <div id={flight.id} className="node">
              <div className="flex space_between underline">
                <div>
                  <p>Depart on {flight[DEPARTURE_FLIGHT].departure_date}</p>
                  <p>Airline: {flight[DEPARTURE_FLIGHT].airline}</p>
                  <div className="node flex height200">
                    <div className="section">
                      <div className="flex">
                        <li>
                          <strong>
                            {flight[DEPARTURE_FLIGHT].departure_time}
                          </strong>
                        </li>
                        {flight[DEPARTURE_FLIGHT].cities.map(
                          (city: string, index: number) =>
                            index <
                            flight[DEPARTURE_FLIGHT].cities.length - 2 ? (
                              <li>
                                <span>--•--</span>
                              </li>
                            ) : (
                              <span>--</span>
                            )
                        )}
                        <li>
                          <strong>
                            {flight[DEPARTURE_FLIGHT].arrival_time}
                          </strong>
                        </li>
                      </div>
                      <div className="flex">
                        {flight[DEPARTURE_FLIGHT].cities.map(
                          (city: string, index: number) =>
                            index <
                            flight[DEPARTURE_FLIGHT].cities.length - 1 ? (
                              <li>{city}-</li>
                            ) : (
                              <li>{city}</li>
                            )
                        )}
                      </div>
                    </div>
                    <div className="flex section">
                      <li>
                        <strong>
                          {flight[DEPARTURE_FLIGHT].total_duration}
                        </strong>
                      </li>
                      <li>
                        <strong>&nbsp;•&nbsp;</strong>
                      </li>
                      <div className="stops">
                        {flight[DEPARTURE_FLIGHT].cities.length == 1 ? (
                          <p>
                            <strong>nonstop</strong>
                          </p>
                        ) : (
                          <p>
                            {/* {flight[DEPARTURE_FLIGHT].cities.length - 2}{" "} */}
                            {/* 'stop' if 1 stop, 'stops' if 2+ stops */}
                            {flight[DEPARTURE_FLIGHT].cities.length - 2 == 1 ? (
                              <p>
                                <strong>1 stop</strong>
                              </p>
                            ) : (
                              <p>
                                <strong>
                                  {flight[DEPARTURE_FLIGHT].cities.length - 2}{" "}
                                  stops
                                </strong>
                              </p>
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                {/* Return */}
                <div>
                  <p>Return on {flight[RETURN_FLIGHT].departure_date}</p>
                  <p>Airline: {flight[RETURN_FLIGHT].airline}</p>

                  <div className="node flex height200">
                    <div className="section">
                      <div className="flex">
                        <li>
                          <strong>
                            {flight[RETURN_FLIGHT].departure_time}
                          </strong>
                        </li>
                        {flight[RETURN_FLIGHT].cities.map(
                          (city: string, index: number) =>
                            index < flight[RETURN_FLIGHT].cities.length - 2 ? (
                              <li>
                                <span>--•--</span>
                              </li>
                            ) : (
                              <span>--</span>
                            )
                        )}
                        <li>
                          <strong>{flight[RETURN_FLIGHT].arrival_time}</strong>
                        </li>
                      </div>
                      <div className="flex">
                        {flight[RETURN_FLIGHT].cities.map(
                          (city: string, index: number) =>
                            index < flight[RETURN_FLIGHT].cities.length - 1 ? (
                              <li>{city}-</li>
                            ) : (
                              <li>{city}</li>
                            )
                        )}
                      </div>
                    </div>
                    <div className="flex section">
                      <li>
                        <strong>{flight[RETURN_FLIGHT].total_duration}</strong>
                      </li>
                      <li>
                        <strong>&nbsp;•&nbsp;</strong>
                      </li>
                      <div className="stops">
                        {flight[RETURN_FLIGHT].cities.length == 1 ? (
                          <p>
                            <strong>nonstop</strong>
                          </p>
                        ) : (
                          <p>
                            {/* {flight[RETURN_FLIGHT].cities.length - 2}{" "} */}
                            {/* 'stop' if 1 stop, 'stops' if 2+ stops */}
                            {flight[RETURN_FLIGHT].cities.length - 2 == 1 ? (
                              <p>
                                <strong>1 stop</strong>
                              </p>
                            ) : (
                              <p>
                                <strong>
                                  {flight[RETURN_FLIGHT].cities.length - 2}{" "}
                                  stops
                                </strong>
                              </p>
                            )}
                          </p>
                        )}
                      </div>
                    </div>
                    <li>
                      {/* Departure Date: {flight[RETURN_FLIGHT].departure_date} */}
                    </li>

                    {/* <li>Arrival Date: {flight[RETURN_FLIGHT].arrival_date}</li> */}
                  </div>
                </div>
              </div>

              <div className="full_width text_align_right">
                <li>Total Price: ${flight[RETURN_FLIGHT].total_price}</li>
                {/* Passing in 'flight' to pass the corresponding flight information, since it is being looped through to display */}
                <button
                  onClick={() => {
                    handleSelectFlight(flight);
                  }}
                >
                  Select
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>Generating Flight Options...</p>
        )}
      </div>
    </div>
  );
}

export default FlightOptions;
