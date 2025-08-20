import React from "react";
import FormManualFlight from "../components/FormManualFlight/FormManualFlight";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import FormWrapper from "../components/FormWrapper";

interface ManualFlightInfo {
  id: number;
  trip_id: number;
  flight_order_id: number;
  cities: Array<string>;
  airline: string;
  one_way: boolean;
  total_duration: string;
  departure_date: string;
  departure_time: string;
  arrival_date: string;
  arrival_time: string;
  total_price: number;
  cabin: string;
}

function ManualFlight() {
  const location = useLocation();
  const trip_id = location.state?.trip_id;
  const [manual_flight_info, setManualFlightInfo] = useState<
    Partial<ManualFlightInfo>
  >({});

  manual_flight_info.trip_id = trip_id;
  manual_flight_info.id = 0;

  return (
    <div title="Flight Entry" className="flex center_content full_width">
      {/* {trip_id} */}
      <FormManualFlight
        manual_flight_info={{
          ...manual_flight_info,
          one_way: manual_flight_info.one_way ?? false,
          departure_date: manual_flight_info.departure_date ?? "",
          arrival_date: manual_flight_info.arrival_date ?? "",
        }}
        setManualFlightInfo={setManualFlightInfo}
      />
    </div>
  );
}

export default ManualFlight;
