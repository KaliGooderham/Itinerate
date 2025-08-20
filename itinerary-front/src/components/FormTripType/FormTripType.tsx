import NumberInput from "../NumberInput/NumberInput";
interface Props {
  trip_type: string;
  setTripType: React.Dispatch<React.SetStateAction<string>>;
  adults_coming: number;
  setAdultsComing: React.Dispatch<React.SetStateAction<number>>;
  children_coming: number;
  setChildrenComing: React.Dispatch<React.SetStateAction<number>>;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

// want an additional two input text boxes to show if 'friends' or 'family' are selected, so that
// the user can input how many adults and how many kids will need to be accomadated
function FormTripType({
  trip_type,
  setTripType,
  adults_coming,
  setAdultsComing,
  children_coming,
  setChildrenComing,
}: Props) {
  // sets the trip type and checks if solo/couples to change "adults coming"
  const handleTripChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTripType(e.target.value);
    if (e.target.value === "solo") {
      setAdultsComing(1);
    }
    if (e.target.value === "couple") {
      setAdultsComing(2);
    }
  };
  return (
    <div className="trip_type">
      <input
        type="radio"
        id="solo_trip"
        name="trip_types"
        value="solo"
        checked={trip_type === "solo"}
        onChange={handleTripChange}
        required
        className="input_trip_type"
      />
      <label htmlFor="solo_trip">Solo</label>

      <input
        type="radio"
        id="couple_trip"
        name="trip_types"
        value="couple"
        checked={trip_type === "couple"}
        onChange={handleTripChange}
        required
      />
      <label htmlFor="couple_trip">Couple</label>

      <input
        type="radio"
        id="friends_trip"
        name="trip_types"
        value="friends"
        checked={trip_type === "friends"}
        onChange={handleTripChange}
        required
      />
      <label htmlFor="friends_trip">Friends</label>

      <input
        type="radio"
        id="family_trip"
        name="trip_types"
        value="family"
        checked={trip_type === "family"}
        onChange={handleTripChange}
        required
      />
      <label htmlFor="family_trip">Family</label>

      {/* Only show when either friends/family is checked... */}
      {(trip_type === "friends" || trip_type === "family") && (
        <div>
          <h4>How many adults?</h4>
          <NumberInput
            value={adults_coming}
            onChange={(e) => setAdultsComing(e.target.valueAsNumber)}
          />
          <h4>How many children?</h4>
          <NumberInput
            value={children_coming}
            onChange={(e) => setChildrenComing(e.target.valueAsNumber)}
          />
        </div>
      )}
    </div>
  );
}

export default FormTripType;
