import { useLocation } from "react-router-dom";
import BackButton from "../components/BackButton";
import FormWrapper from "../components/FormWrapper";
import NavigationButton from "../components/Buttons/NavigationButton";

function HotelDetails() {
  const location = useLocation();
  const hotel = location.state?.hotel || {};
  const trip_id = location.state?.trip_id || -1;
  return (
    <div className="flex center_content">
      <div title={hotel.name} className="width node">
        <span className="text_align_center">
          <h2>{hotel.name}</h2>
        </span>
        <div className="node">
          <div>
            <li>{hotel.description}</li>

            <li>
              {hotel.rating}/5 Stars with {hotel.review_count} reviews
            </li>
            <li>${hotel.price_per_night} Per Night</li>
            <li>Distance from airport: {hotel.dist_from_airport}km</li>
            <div className="node">
              <li>Amenities</li>
              {hotel.amenities.map((item: string) => (
                <li>{item}</li>
              ))}
            </div>
            <li>Check-In Time: {hotel.checkin_time}</li>
            <li>Check-Out Time: {hotel.checkout_time}</li>
            <a href={hotel.link} target="_blank" rel="noopener roreferrer">
              Book Here
            </a>
          </div>
        </div>
        <div className="flex space_between">
          <BackButton text="Back" />
          <NavigationButton
            text="Booking Confirmed"
            endpoint="/confirm-stay"
            params={{ hotel: hotel, trip_id: trip_id }}
            className="next_button"
          />
        </div>
      </div>
    </div>
  );
}

export default HotelDetails;
