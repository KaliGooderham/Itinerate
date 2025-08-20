import React from "react";
import ShortTextInput from "../ShortTextInput";
import NumberInput from "../NumberInput/NumberInput";
import DateInput from "../DateInput";

interface Props {
  manual_flight_info: Record<string, any>;
  setManualFlightInfo: React.Dispatch<
    React.SetStateAction<Record<string, any>>
  >;
}
function TextInputsManualFlight({
  manual_flight_info,
  setManualFlightInfo,
}: Props) {
  return (
    <div>
      <div className="flex">
        <p>Airline IATA codes, separated by commas: &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: ORD, LTA, FCO"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              cities: e.target.value.split(","),
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Airline: &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: United Airlines"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              airline: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Total Duration: &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: 15H20M"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              total_duration: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Departure Date: &nbsp;</p>
        <DateInput
          id_label="departure_date"
          value={manual_flight_info.departure_date ?? ""}
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              departure_date: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Depature Time: &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: 12:30pm"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              departure_time: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Arrival Date: &nbsp;</p>
        <DateInput
          date_label="Arrival Date"
          id_label="arrival_date"
          value={manual_flight_info.arrival_date ?? ""}
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              arrival_date: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Arrival Time: &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: 2:45pm"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              arrival_time: e.target.value,
            }));
          }}
        />
      </div>
      <div className="flex">
        <p>Total Price: $</p>
        <NumberInput
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              total_price: e.target.valueAsNumber,
            }));
          }}
          two_decimal_places
          placeholder="Ex: 567.89"
        />
      </div>
      <div className="flex">
        <p>Economy, Premium Economy, Business, etc... &nbsp;</p>
        <ShortTextInput
          placeholder="Ex: Economy"
          onChange={(e) => {
            setManualFlightInfo((prev) => ({
              ...prev,
              cabin: e.target.value,
            }));
          }}
        />
      </div>
    </div>
  );
}

export default TextInputsManualFlight;
