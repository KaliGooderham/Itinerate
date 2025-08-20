import FormManualStay from "../components/FormManualStay/FormManualStay";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import FormWrapper from "../components/FormWrapper";

// have interface for what the dictionary for the stay should look like
// pass in that dictionary to FormManualStay and update it with the values the user inputs
// click confirm and save to database
// EASY PEASYYYY

// name, link, address, check-in date & time, check-out date & time, total cost, room count (optional), trip_id is part of it
// does NOT include rating, review count, price_per_night, description, dist_from_airport, amenities
interface ManualStayInfo {
  trip_id: number;
  name: string;
  link: string;
  address: string;
  checkin_date: string;
  checkin_time: string;
  checkout_date: string;
  checkout_time: string;
  total_cost: number;
}

function ManualStay() {
  const location = useLocation();
  const trip_id = location.state?.trip_id || -1;
  const [manual_stay_info, setManualstayInfo] = useState<
    Partial<ManualStayInfo>
  >({});
  manual_stay_info.trip_id = trip_id;

  return (
    <FormWrapper title="Manual Stay Information">
      {/* {trip_id} */}
      <FormManualStay
        stay_data={{
          ...manual_stay_info,
          checkin_date: manual_stay_info.checkin_date ?? "",
          checkout_date: manual_stay_info.checkout_date ?? "",
          rating: null,
          review_count: null,
          price_per_night: null,
          description: null,
          dist_from_airport: null,
          amenities: null,
          room_count: null,
        }}
        setStayData={setManualstayInfo}
      />
    </FormWrapper>
  );
}

export default ManualStay;
