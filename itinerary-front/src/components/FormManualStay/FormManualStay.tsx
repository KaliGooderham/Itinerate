import React from "react";
import api from "../../api";
import { useNavigate } from "react-router-dom";
import BackButton from "../BackButton";
import ShortTextInput from "../ShortTextInput";
import DateInput from "../DateInput";
import NumberInput from "../NumberInput/NumberInput";
import AutocompleteLocation from "../LocationAutofill/AutocompleteLocation";

interface Props {
  stay_data: Record<string, any>;
  setStayData: React.Dispatch<React.SetStateAction<Record<string, any>>>;
}

// KALITODO: it would be good to add something here that says if you reload, data could be lost
// OR on reload, go back to /trip{trip_id}
// I think either way, I would have to add trip_id to local storage

// name, link, address, check-in date & time, check-out date & time, total cost, room count (optional), trip_id is part of it
// does NOT include rating, review count, price_per_night, description, dist_from_airport, amenities
function FormManualStay({ stay_data, setStayData }: Props) {
  const navigate = useNavigate();

  const handleAddingStay = async () => {
    try {
      console.log(JSON.stringify(stay_data, null, 2));
      const response = await api.post("/confirm-stay", stay_data);
      console.log("Stay submitted:", response.data);
      navigate(`/trip/${stay_data.trip_id}`);
    } catch (error) {
      console.error("Error submitting stay:", error);
    }
  };

  // KALITODO: I would like to have some validation here later on
  return (
    <div className="flex center_content">
      <form>
        <BackButton text="Back" />
        {/* manual input here */}
        {/* KALITODO: Change button type to submit? Issue with it for now as trip_id gets lost I think... */}
        <div title="Content">
          <div className="flex">
            <p>Name: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: Hotel Trivago"
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  name: e.target.value,
                }));
              }}
            />
          </div>

          <div className="flex">
            <p>Address: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: 123 South St."
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  address: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Link: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: https://hotel.com"
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  link: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Check-In Date: &nbsp;</p>
            <DateInput
              // date_label="Check-in Date: &nbsp;"
              value={stay_data.checkin_date ?? ""}
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  checkin_date: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Check-out Date: &nbsp;</p>
            <DateInput
              // date_label="Check-out Date: &nbsp;"
              value={stay_data.checkout_date ?? ""}
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  checkout_date: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Check-In Time: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: 3:00pm"
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  checkin_time: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Check-Out Time: &nbsp;</p>
            <ShortTextInput
              placeholder="Ex: 11:00am"
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  checkout_time: e.target.value,
                }));
              }}
            />
          </div>
          <div className="flex">
            <p>Total Cost in USD: $</p>
            <NumberInput
              onChange={(e) => {
                setStayData((prev) => ({
                  ...prev,
                  total_cost: e.target.valueAsNumber,
                }));
              }}
              two_decimal_places
              placeholder="Ex: 650.00"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            handleAddingStay();
          }}
          className="next_button"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default FormManualStay;
