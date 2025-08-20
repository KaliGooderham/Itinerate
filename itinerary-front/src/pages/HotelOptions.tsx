import { useLocation, useNavigate } from "react-router-dom";
import api from "../api";
import { useEffect, useState } from "react";
import BackButton from "../components/BackButton";
import FormWrapper from "../components/FormWrapper";

// ping the backend to grab trip information, then format a statement
// for the ai model (grab flight information as well?) <-- I think this would make
// the most sense... just to have it maybe?
function HotelOptions() {
  const location = useLocation();
  const trip_id = Number(location.state?.trip_id) || -1;
  const [hotel_list, setHotelList] = useState<Record<string, any>>();
  const navigate = useNavigate();

  const fetchHotels = async () => {
    try {
      const response = await api.post("/hotel-options", { trip_id: trip_id });
      setHotelList(response.data);
    } catch (error) {
      console.error(`Error fetching hotels: ${error}`);
    }
  };

  const seeHotelDetails = (hotel: Record<string, any>) => {
    navigate("/hotel-details", { state: { hotel, trip_id } });
  };

  useEffect(() => {
    fetchHotels();
  }, []);
  return (
    <div className="flex center_content">
      <div title="Hotel Options" className="node width">
        <span className="text_align_center">
          <h2>Hotel Options</h2>
        </span>
        <BackButton text="Back" />
        {/* <button onClick={fetchHotels}>Fetch Hotels</button> */}
        {/* {hotel_list &&
        hotel_list.map((hotel: Record<string, any>) => {
          <ul>
            <li>{hotel.rating}</li>
          </ul>;
        })} */}
        {hotel_list &&
          hotel_list.map((hotel: Record<string, any>) => (
            <div className="node">
              <li>{hotel.name}</li>
              <li>{hotel.description}</li>

              <li>
                {hotel.rating}/5 Stars with {hotel.review_count} reviews
              </li>
              <li>${hotel.price_per_night} Per Night</li>
              <div className="text_align_right">
                <button
                  onClick={() => {
                    seeHotelDetails(hotel);
                  }}
                >
                  More Details
                </button>
              </div>
              {/* <a href={hotel.link} target="_blank" rel="noopener roreferrer">
              Book
            </a> */}
            </div>
          ))}
      </div>
    </div>
  );
}

export default HotelOptions;
