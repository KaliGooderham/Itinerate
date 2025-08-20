import AutocompleteLocation from "../components/LocationAutofill/AutocompleteLocation";
import { useNavigate, useParams } from "react-router-dom";
import FormWrapper from "../components/FormWrapper";
import ShortTextInput from "../components/ShortTextInput";
import NumberInput from "../components/NumberInput/NumberInput";
import { useState } from "react";
import api from "../api";
import BackButton from "../components/BackButton";

// use type instead of interface for showing blueprint of how an object should look
type Experience = {
  trip_id: number;
  experience: string;
  description: string;
  location: string;
  address: string;
  cost_per_person: number;
};

function ManualExperience() {
  let params = useParams();
  const navigate = useNavigate();
  const trip_id = params.trip_id;
  const [exp, setExp] = useState<Experience>({
    trip_id: Number(trip_id),
    experience: "",
    description: "",
    location: "",
    address: "",
    cost_per_person: 0.0,
  });

  // submitting to database and navigate back to trip_details if good
  const handleSubmit = async () => {
    try {
      const response = await api.post("/confirm-manual-experience", exp);
      response.data.message === "success"
        ? navigate(`/trip/${trip_id}`)
        : alert("An experience with that title already exists.");
      // KALITODO: if the experience already exists under that name, let the user know and don't navigate
    } catch (error) {
      console.error(`There was an error submitting to database: ${error}`);
    }
  };

  // UPDATING VALUE FROM USESTATE DICTIONARY
  const updateExp = (key: string, value: any) => {
    setExp((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <FormWrapper title="Add Experience">
      <BackButton text="Back" />
      <div className="flex center_content">
        <div title="Content">
          <div className="flex">
            <p>Title: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: Pasta Making"
              onChange={(e) => {
                updateExp("experience", e.target.value);
              }}
            />
          </div>
          <div className="flex">
            <p>Description: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: Ravioli & Spagetti"
              onChange={(e) => {
                updateExp("description", e.target.value);
              }}
            />
          </div>
          {/* KALITODO: When location API is implemented, update here... */}
          <div className="flex">
            <p>Location: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: Rome, Italy"
              onChange={(e) => {
                updateExp("location", e.target.value);
              }}
            />
          </div>
          <div className="flex">
            <p>Address: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: 345 South St."
              onChange={(e) => {
                updateExp("address", e.target.value);
              }}
            />
          </div>
          <div className="flex">
            <p>Cost Per Person: $</p>
            <NumberInput
              placeholder="Ex: 180"
              two_decimal_places
              min_value={0}
              onChange={(e) => {
                updateExp("cost_per_person", e.target.valueAsNumber);
              }}
            />
          </div>
        </div>
      </div>
      <button type="button" onClick={handleSubmit} className="next_button">
        Submit
      </button>
    </FormWrapper>
  );
}

export default ManualExperience;
