import AutocompleteLocation from "../LocationAutofill/AutocompleteLocation";

interface Props {
  from_location: string;
  to_location: string;
  one_way: boolean;
  setFromLocation: React.Dispatch<React.SetStateAction<string>>;
  setToLocation: React.Dispatch<React.SetStateAction<string>>;
  setOneWay: React.Dispatch<React.SetStateAction<boolean>>;
}
function FormUserLocationInfo({
  one_way,
  setOneWay,
  from_location,
  setFromLocation,
  to_location,
  setToLocation,
}: Props) {
  return (
    <div className="width40">
      <AutocompleteLocation
        location={from_location}
        setLocation={setFromLocation}
        types={["(cities)"]}
      />

      <AutocompleteLocation
        location={to_location}
        setLocation={setToLocation}
        types={["(cities)"]}
      />
    </div>
  );
}

export default FormUserLocationInfo;
