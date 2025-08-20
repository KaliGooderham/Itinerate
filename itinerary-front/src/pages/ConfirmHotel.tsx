import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import FormWrapper from "../components/FormWrapper";
import BackButton from "../components/BackButton";
import { useState } from "react";
import DateInput from "../components/DateInput";
import { useEffect } from "react";
import NumberInput from "../components/NumberInput/NumberInput";

// KALITODO: add some kind of interface for what full_hotel_dict should look like...

function ConfirmHotel() {
  const location = useLocation();
  const navigate = useNavigate();
  const hotel = location.state?.hotel;
  const trip_id = location.state?.trip_id;
  const [full_hotel_dict, setFullHotelDict] = useState<Record<string, any>>();
  const [checkin_date, setCheckinDate] = useState<string>();
  const [checkout_date, setCheckoutDate] = useState<string>();
  const [total_cost, setTotalCost] = useState<number>();
  const [room_count, setRoomCount] = useState<number>();

  const handleSubmit = async (event: React.FormEvent) => {
    setFullHotelDict({
      ...hotel,
      ["checkin_date"]: checkin_date,
      ["checkout_date"]: checkout_date,
      ["total_cost"]: total_cost,
      ["room_count"]: room_count,
      ["trip_id"]: trip_id,
    });
    event.preventDefault();
    // add all the information gathered into full_hotel_dict, and send to backend to be added to db
  };

  // waiting for full_hotel_dict to be changed officially, since there can be a latency between the call to set it
  // in the useState and when it ACTUALLY gets updated.
  useEffect(() => {
    if (full_hotel_dict) {
      //   console.log(JSON.stringify(full_hotel_dict, null, 2));
      const confirm_hotel = async () => {
        try {
          const response = await api.post("/confirm-stay", full_hotel_dict);
          response.data.message == "success" &&
            navigate(`/experiences/${trip_id}`, { state: { trip_id } });
        } catch (error) {
          console.error(`Error committing hotel to database: ${error}`);
        }
      };
      confirm_hotel();
    }
  }, [full_hotel_dict]); // Runs ONLY when full_hotel_dict updates

  return (
    <FormWrapper title="Add Details and Confirm">
      <form>
        <ul>
          <li>{hotel.name}</li>
          <li>{hotel.description}</li>

          <li>
            {hotel.rating}/5 Stars with {hotel.review_count} reviews
          </li>
          <li>${hotel.price_per_night} Per Night</li>
          <li>Distance from airport: {hotel.dist_from_airport}km</li>
          <li>Amenities</li>
          {hotel.amenities.map((item: string) => (
            <li>{item}</li>
          ))}
          <li>Check-In Time: {hotel.checkin_time}</li>
          <li>Check-Out Time: {hotel.checkout_time}</li>
        </ul>
        <div>
          <DateInput
            date_label="Check-In Date"
            onChange={(e) => {
              setCheckinDate(e.target.value);
            }}
          />
          <DateInput
            date_label="Check-Out Date"
            onChange={(e) => {
              setCheckoutDate(e.target.value);
            }}
          />
          <NumberInput
            onChange={(e) => {
              setTotalCost(e.target.valueAsNumber);
            }}
            two_decimal_places
            placeholder="Total Cost in USD"
          />
          <NumberInput
            onChange={(e) => {
              setRoomCount(e.target.valueAsNumber);
            }}
            placeholder="Number of Rooms"
          />
        </div>
        <button
          type="button"
          onClick={(event) => {
            handleSubmit(event);
          }}
          className="next_button"
        >
          Submit
        </button>
      </form>
      <BackButton text="Back" />
    </FormWrapper>
  );
}

export default ConfirmHotel;
