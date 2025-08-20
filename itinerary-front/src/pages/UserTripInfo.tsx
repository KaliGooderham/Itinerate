import { useAuth } from "../components/AuthContent/AuthContent";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import api from "../api";
import { useState } from "react";
function UserTripInfo() {
  const { user, user_id } = useAuth();
  const navigate = useNavigate();
  const [tripData, setTripData] = useState<Record<string, any> | null>(null);
  const [trip_id, setTripId] = useState(Number);

  const fetchUserInfo = async () => {
    try {
      const response = await api.get("/trips");
      console.log(response.data);
      setTripData(response.data);
    } catch (error) {
      console.error("error fetching state", error);
    }
  };

  // TODO: move this into another component to show the data
  // const fetchUserTripInfo = async (user_id: Number, trip_id: Number) => {
  //   try {
  //     const response = await api.get("/user-trip-info", {
  //       params: { user_id: user_id, trip_id: trip_id },
  //     });
  //     // replace console.log with movement to another component and pass the data (like in BaselineInfo)
  //     navigate("/trip");
  //     console.log(response.data);
  //   } catch (error) {
  //     console.error("error fetching user trip information", error);
  //   }
  //   console.log(trip_id);
  // };

  const deleteTrip = async (trip_id: number) => {
    await api.delete("/trips", {
      params: { trip_id: trip_id },
    });
    fetchUserInfo();
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  return (
    <div className="">
      <header className="flex center_content">
        <h1 className="width title">Trips</h1>
      </header>
      <div className="flex center_content">
        {user ? (
          <div className="trip_options width">
            <div className="flex center_content">
              <div
                id="trips_upcoming_add"
                className="flex space_between total_width"
              >
                <h4>Saved Trips</h4>
                <button
                  onClick={() => {
                    navigate("/add-trip");
                  }}
                  id="add_trip"
                  className="next_button"
                >
                  New Trip
                </button>
              </div>
            </div>

            <div id="trip_container">
              <div id="sub_trip_container">
                {tripData &&
                  tripData.reverse().map((trip: Record<string, any>) => (
                    <div key={trip.id}>
                      {/* Show trip summary after trip has been created */}
                      <button
                        onClick={() => {
                          navigate(`/trip/${trip.id}`);
                        }}
                        key={trip.id}
                        className="trip_option_button"
                      >
                        <div className="flex total_width">
                          <div className="total_width">
                            <h4>{trip.title}</h4>
                            {/* <p>TRIP_ID HERE:{trip.id}</p> */}
                            <p>
                              {trip.from_location} to {trip.to_location}
                            </p>
                            <p>
                              {trip.departure_date} to {trip.return_date}
                            </p>
                          </div>
                          <img
                            alt="Picture here"
                            src="europe.jpeg"
                            className="contain_object_cover img_corners"
                          />
                        </div>
                        {/* KALITODO: SHOW THIS ON HOVER */}
                        <button
                          onClick={(event: React.FormEvent) => {
                            deleteTrip(trip.id);
                            event.stopPropagation();
                          }}
                          id="trip_delete"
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
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ) : (
          <p>Sign in to create trips</p>
        )}
      </div>
    </div>
  );
}

export default UserTripInfo;
