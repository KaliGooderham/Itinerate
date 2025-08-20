import React from "react";
import FormWrapper from "../components/FormWrapper";
import BackButton from "../components/BackButton";
import { useParams, useNavigate } from "react-router-dom";
import ManualAddButton from "../components/ManualAddButton";

function Experiences() {
  const params = useParams();
  const navigate = useNavigate();
  const trip_id = params.trip_id;
  return (
    <FormWrapper title="Experiences">
      {/* <BackButton text="Back" /> */}
      <div className="flex center_content">
        <ul className="button_stack center_content">
          <li>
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
          </li>
          <li>
            <ManualAddButton
              type="Experiences"
              trip_id={Number(trip_id)}
              navigate_to={`/manual-experience/${trip_id}`}
            />
          </li>
          <li>
            <button
              onClick={() => {
                navigate(`/trip/${trip_id}`);
              }}
              className="button"
            >
              Skip Experiences
            </button>
          </li>
        </ul>
      </div>
    </FormWrapper>
  );
}

export default Experiences;
