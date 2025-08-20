import DateInput from "../DateInput/DateInput";
import { useState, useEffect } from "react";
import FormTripType from "../FormTripType";
import FormActivitiesToDo from "../FormActivitiesToDo/FormActivitiesToDo";
import { useMultistepForm } from "../../hooks/useMultistepForm";
import FormUserLocationInfo from "../FormUserLocationInfo";
import FormWrapper from "../FormWrapper";
import {
  isValidReturnDate,
  isValidDepartureDate,
} from "../../utils/dateValidation";
import api from "../../api";
import { useNavigate } from "react-router-dom";
import FormBudgetInfo from "../FormBudgetInfo";
import { useAuth } from "../AuthContent/AuthContent";
import ShortTextInput from "../ShortTextInput";

function AddTrip() {
  // setting constants
  // TODO: Take out dummy data later on
  const { user, user_id } = useAuth();
  const navigate = useNavigate();
  // const [from_location, setFromLocation] = useState("Chicago, IL");
  // const [to_location, setToLocation] = useState("Rome, Italy");
  // const [one_way, setOneWay] = useState(false);
  // const [departure_date, setDepartureDate] = useState("2025-04-11");
  // const [return_date, setReturnDate] = useState("2025-05-11");
  // const [trip_type, setTripType] = useState("solo");
  // const [adults_coming, setAdultsComing] = useState(1);
  // const [children_coming, setChildrenComing] = useState(0);
  // const [activities, setActivities] = useState<string[]>([]);
  // const [budget_min, setBudgetMin] = useState(0);
  // const [budget_max, setBudgetMax] = useState(8000);
  // const [title, setTitle] = useState("User Trip Title");
  const [from_location, setFromLocation] = useState("");
  const [to_location, setToLocation] = useState("");
  const [one_way, setOneWay] = useState(false);
  const [departure_date, setDepartureDate] = useState("");
  const [return_date, setReturnDate] = useState("");
  const [trip_type, setTripType] = useState("");
  const [adults_coming, setAdultsComing] = useState(1);
  const [children_coming, setChildrenComing] = useState(0);
  const [activities, setActivities] = useState<string[]>([]);
  const [budget_min, setBudgetMin] = useState(0);
  const [budget_max, setBudgetMax] = useState(0);
  const [title, setTitle] = useState("");
  const info_dict = {
    user_id: user_id,
    title: title,
    from_location: from_location,
    to_location: to_location,
    one_way: one_way,
    departure_date: departure_date,
    return_date: return_date,
    trip_type: trip_type,
    adults_coming: adults_coming,
    children_coming: children_coming,
    activities: activities,
    budget_min: budget_min,
    budget_max: budget_max,
  };

  // GET HTTP request to the BE, this will be used later on when
  // showing the data that the user put in
  const fetchUserInfo = async () => {
    try {
      const response = await api.get("/trips");
      console.log(response.data);
    } catch (error) {
      console.error("error fetching state", error);
    }
  };

  // sends dictionary with all recorded values from AddTrip to BE
  const addUserInfo = async (info_dict: Record<string, any>) => {
    try {
      await api.post("/add-trip", info_dict);
      fetchUserInfo();
    } catch (error) {
      console.error("error adding state");
    }
  };

  // runs when the component is mounted: since there are no dependencies in the dependency array,
  // this is the only time during which it will run
  useEffect(() => {
    fetchUserInfo();
  }, []);

  // using the useMultistepForm Hook!
  const {
    steps,
    current_step_index,
    step,
    is_first_step,
    is_last_step,
    next,
    back,
  } = useMultistepForm([
    <div
      title="Where are you coming from and going to?"
      className="text_align_center"
    >
      <h2 className="height50">Where are you coming from and going to?</h2>
      <div className="flex center_content">
        <FormUserLocationInfo
          from_location={from_location}
          setFromLocation={setFromLocation}
          to_location={to_location}
          setToLocation={setToLocation}
          one_way={one_way}
          setOneWay={setOneWay}
        />
      </div>
    </div>,
    <div className="text_align_center">
      <div>
        <h2>When are you leaving and coming back?</h2>
        <p>Choose your dates.</p>
      </div>

      {/* https://www.reddit.com/r/tailwindcss/comments/1i6gp8i/28_free_calendar_date_picker_components/ */}
      <div className="flex space_between">
        <DateInput
          date_label="Departure Date"
          id_label="departure_date"
          value={departure_date}
          onChange={(e) =>
            isValidDepartureDate(e.target.value)
              ? setDepartureDate(e.target.value)
              : alert("Departure Date must be after the current date.")
          }
        />
        <DateInput
          date_label="Return Date"
          id_label="return_date"
          value={return_date}
          onChange={(e) =>
            isValidReturnDate(departure_date, e.target.value)
              ? setReturnDate(e.target.value)
              : alert("Return date must be after departure date.")
          }
        />
      </div>
    </div>,
    <FormWrapper title="What kind of trip is this and who is coming?">
      <FormTripType
        trip_type={trip_type}
        setTripType={setTripType}
        adults_coming={adults_coming}
        setAdultsComing={setAdultsComing}
        children_coming={children_coming}
        setChildrenComing={setChildrenComing}
        onChange={(e) => setTripType(e.target.value)}
      />
    </FormWrapper>,
    // TODO: BUDGET
    <FormWrapper title="Is there a budget in mind?">
      <FormBudgetInfo
        budget_min={budget_min}
        setBudgetMin={setBudgetMin}
        budget_max={budget_max}
        setBudgetMax={setBudgetMax}
      />
    </FormWrapper>,
    <FormWrapper title="Tell us what you're interested in">
      <p>Select all that apply</p>
      <FormActivitiesToDo
        activities={activities}
        setActivities={setActivities}
      />
    </FormWrapper>,
    <FormWrapper title="What would you like to name this trip?">
      <ShortTextInput
        placeholder="Trip Title"
        onChange={(e) => {
          setTitle(e.target.value);
        }}
      ></ShortTextInput>
    </FormWrapper>,
  ]);

  // what happens when the 'submit' button is pushed
  const handleSubmit = (event: React.FormEvent) => {
    // prevents system from refreshing the page
    event.preventDefault();
    if (!is_last_step) {
      next();
    } else {
      fetchUserInfo();
      addUserInfo(info_dict);
      alert("submitted");
      // send info_dict then display
      navigate("/trip-summary", { state: { info_dict } });
    }
  };
  return (
    <div className="flex center_content">
      <div id="trip_forms" className="flex center_content node width">
        {user ? (
          <form
            onSubmit={handleSubmit}
            className="width60 full_height vertical_spacing"
            // className="width60 full_height vertical_spacing test"
          >
            {/* <div style={{ position: "absolute", top: ".5rem", right: ".5rem" }}>
          {current_step_index + 1}/{steps.length}
        </div> */}

            {/* printing out the page... */}
            <div className="step height">{step}</div>

            <div className="flex space_between tpadding10 third_height">
              {!is_first_step ? (
                <button type="button" onClick={back} className="back_button">
                  Back
                </button>
              ) : (
                <button type="button" className="placeholder"></button>
              )}
              <button type="submit" className="next_button">
                {is_last_step ? "Finish" : "Next"}
              </button>
            </div>

            {/* <button type="submit">Submit</button> */}
          </form>
        ) : (
          <div>Sign in to create trips</div>
        )}
      </div>
    </div>
  );
}

export default AddTrip;
