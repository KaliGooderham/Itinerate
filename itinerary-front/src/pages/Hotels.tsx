import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BackButton from "../components/BackButton";
import FormWrapper from "../components/FormWrapper";
import ManualAddButton from "../components/ManualAddButton";

function Hotels() {
  const location = useLocation();
  const navigate = useNavigate();
  const trip_id = location.state?.trip_id || -1;
  const skipHotel = (event: React.FormEvent) => {
    event.preventDefault();
    navigate(`/experiences/${trip_id}`);
  };
  return (
    <FormWrapper title="Hotels">
      {/* <BackButton text="Back" /> */}
      {/* {trip_id} */}
      <div className="flex center_content">
        <ul className="button_stack center_content">
          <li>
            <button
              onClick={() => {
                navigate("/hotel-options", { state: { trip_id } });
              }}
              className="button"
            >
              Find Hotel
            </button>
          </li>
          <li>
            <ManualAddButton
              type="Hotels"
              trip_id={Number(trip_id)}
              navigate_to="/manual-stays"
            />
          </li>
          <li>
            <button
              onClick={(event) => {
                skipHotel(event);
              }}
              className="button"
            >
              Skip adding a hotel
            </button>
          </li>
        </ul>
      </div>
    </FormWrapper>
  );
}

export default Hotels;
