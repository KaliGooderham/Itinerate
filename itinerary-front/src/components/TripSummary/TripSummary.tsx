interface Props {
  tripData: Record<string, any>;
}
function TripSummary({ tripData }: Props) {
  return (
    <form>
      {tripData ? (
        <div className="node">
          <div className="underline">
            <h2 className="">{tripData.title}</h2>
          </div>
          {/* <li>User ID: {tripData.user_id}</li>
          <li>Trip ID: {tripData.id}</li> */}
          <div className="underline">
            <h4>
              {tripData.from_location} to {tripData.to_location}
            </h4>
            <p>
              {tripData.departure_date} - {tripData.return_date}
            </p>
          </div>

          <div className="underline">
            <li>Trip Type: {tripData.trip_type}</li>
            <ul>
              <li>Adults: {tripData.adults_coming}</li>
              <li>Children: {tripData.children_coming}</li>
            </ul>
          </div>

          <li className="underline">
            {" "}
            Activities:
            <ul>
              {tripData.activities.map((activity: string) => (
                <li key={activity}>{activity}, </li>
              ))}
            </ul>
          </li>

          <li>Budget</li>
          <li>
            ${tripData.budget_min} - ${tripData.budget_max}
          </li>
        </div>
      ) : (
        <p>Not pulling from database correctly...</p>
      )}
    </form>
  );
}

export default TripSummary;
