import React from "react";
import { useState } from "react";
import Checkbox from "../Checkbox";
import TextInputsManualFlight from "./TextInputsManualFlight";
import api from "../../api";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../BackButton";

interface Props {
  manual_flight_info: Record<string, any>;
  setManualFlightInfo: React.Dispatch<
    React.SetStateAction<Record<string, any>>
  >;
}

// KALITODO: it would be good to add something here that says if you reload, data could be lost
// OR on reload, go back to /trip{trip_id}
// I think either way, I would have to add trip_id to local storage
function FormManualFlight({ manual_flight_info, setManualFlightInfo }: Props) {
  const [flight_order_id_counter, setFlightOrderIDCounter] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      try {
        const response = await api.get("/num-flights-user-trip", {
          params: { trip_id: manual_flight_info.trip_id },
        });

        const fetched_id = response.data > 0 ? response.data : 0;
        setFlightOrderIDCounter(fetched_id);

        setManualFlightInfo((prev) => ({
          ...prev,
          flight_order_id: fetched_id,
        }));

        console.log(`Set flight_order_id to: ${fetched_id}`);
      } catch (error) {
        console.error(`Error fetching flight count: ${error}`);
      }
    };

    init();
  }, [manual_flight_info.trip_id, setManualFlightInfo]);

  const handleAddingFlight = async () => {
    try {
      const response = await api.post("/confirm-flight", [manual_flight_info]);
      console.log("Flight submitted:", response.data);

      const newResponse = await api.get("/num-flights-user-trip", {
        params: { trip_id: manual_flight_info.trip_id },
      });

      const updatedCount = newResponse.data > 0 ? newResponse.data : 0;
      setFlightOrderIDCounter(updatedCount);
      setManualFlightInfo((prev) => ({
        ...prev,
        flight_order_id: updatedCount,
      }));
      // Navigate back to trip/trip_id
      navigate(`/trip/${manual_flight_info.trip_id}`);
    } catch (error) {
      console.error("Error submitting flight:", error);
    }
  };

  // KALITODO: I would like to have some validation here later on
  return (
    <form>
      <div className="text_align_center">
        <h2>Flight Entry</h2>
        <div className="children_full_width">
          <span>
            <BackButton text="Back" className="text_align_left" />
          </span>
          <div className="flex">
            <Checkbox
              input_id="one_way_yes"
              input_name="one_way"
              input_value="one_way"
              label_htmlfor="one_way"
              label_inside="Nonstop?"
              checked={manual_flight_info.one_way ?? false}
              div_classname="flex"
              onChange={(e) => {
                setManualFlightInfo((prev) => ({
                  ...prev,
                  one_way: e.target.checked,
                }));
              }}
            />
          </div>
          {/* {manual_flight_info.one_way ? <div>ONE WAY</div> : <div>ROUND-TRIP</div>} */}

          <TextInputsManualFlight
            manual_flight_info={manual_flight_info}
            setManualFlightInfo={setManualFlightInfo}
          />
        </div>
        {/* KALITODO: Change button type to submit? Issue with it for now as trip_id gets lost I think... */}
        <button
          type="button"
          onClick={() => {
            handleAddingFlight();
          }}
          className="next_button"
        >
          Submit
        </button>
      </div>
    </form>
  );
}

export default FormManualFlight;
