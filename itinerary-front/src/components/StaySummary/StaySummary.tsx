import api from "../../api";
interface Props {
  hotelData: Record<string, any>;
  fetchTripInformation?: () => void;
}
function StaySummary({ hotelData, fetchTripInformation }: Props) {
  const deleteStay = async (trip_id: Number) => {
    try {
      const response = await api.delete("/stay-delete", {
        params: { trip_id },
      });
    } catch (error) {
      console.error(`Error deleting stay: ${error}`);
    }
    // re-fetching trip information to update the page information
    fetchTripInformation && fetchTripInformation();
  };
  return (
    <div>
      {hotelData &&
        hotelData.map((hotel: Record<string, any>) => (
          <div className="node parent_delete" key={hotel.id}>
            <div className="flex space_between">
              <h4>{hotel.name}</h4>
              <button
                type="button"
                onClick={() => {
                  deleteStay(Number(hotel.trip_id));
                }}
                className="delete"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="24px"
                  viewBox="0 -960 960 960"
                  width="24px"
                  fill="#e3e3e3"
                >
                  <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm80-160h80v-360h-80v360Zm160 0h80v-360h-80v360Z" />
                </svg>
              </button>
            </div>

            {hotel.description && <li>{hotel.description}</li>}
            {hotel.room_count && <li>Room Count: {hotel.room_count}</li>}
            <li>Check-in Date: {hotel.checkin_date}</li>
            <li>Check-out Date: {hotel.checkout_date}</li>
            <li>Check-in Time: {hotel.checkin_time}</li>
            <li>Check-out Time: {hotel.checkout_time}</li>
            {hotel.total_cost && <li>Total Cost: ${hotel.total_cost}</li>}
            <li>Address: {hotel.address}</li>
          </div>
        ))}
    </div>
  );
}

export default StaySummary;
