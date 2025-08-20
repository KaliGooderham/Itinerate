import Checkbox from "../Checkbox";
import { useState } from "react";
interface Props {
  activities: string[];
  setActivities: React.Dispatch<React.SetStateAction<string[]>>;
}

function FormActivitiesToDo({ setActivities }: Props) {
  const [checked_items, setCheckedItems] = useState<{ [key: string]: boolean }>(
    {
      wellness_retreat: false,
      outdoor_activities: false,
      food_exploration: false,
      sightseeing: false,
      tours: false,
      physical_activity: false,
      amusement_parks: false,
      cooking_and_baking: false,
      childrens_activities: false,
      conventions: false,
      festivals: false,
      relaxing: false,
      art_and_culture: false,
      shopping: false,
      attractions: false,
    }
  );

  //KALITODO: There is something broken here where activites get added multiple times.
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target;

    setCheckedItems((prev) => ({ ...prev, [value]: checked }));
    if (checked) {
      // adds to array
      setActivities((prevActivities) => [...prevActivities, value]);
    } else {
      // filters out of array
      setActivities((prevActivities) =>
        // 'activity' is each element in the array of 'prevActivities', so when iterating through the array
        // if the system finds the value we are looking for, then we create a new array with that value
        // filtered out, since when this runs, the checkbox is 'unchecked'
        prevActivities.filter((activity) => activity !== value)
      );
    }
  };
  return (
    <div id="activities_checkbox_div">
      <Checkbox
        input_id="wellness_retreat"
        input_name="activity"
        input_value="wellness_retreat"
        label_htmlfor="wellness_retreat"
        label_inside="Wellness Retreat"
        checked={checked_items.wellness_retreat}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="outdoor_activities"
        input_name="activity"
        input_value="outdoor_activities"
        label_htmlfor="outdoor_activities"
        label_inside="Outdoors"
        checked={checked_items.outdoor_activities}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="food_exploration"
        input_name="activity"
        input_value="food_exploration"
        label_htmlfor="food_exploration"
        label_inside="Food Exploration"
        checked={checked_items.food_exploration}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="sightseeing"
        input_name="activity"
        input_value="sightseeing"
        label_htmlfor="sightseeing"
        label_inside="Sightseeing"
        checked={checked_items.sightseeing}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="tours"
        input_name="activity"
        input_value="tours"
        label_htmlfor="tours"
        label_inside="Tours"
        checked={checked_items.tours}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="physical_activity"
        input_name="activity"
        input_value="physical_activity"
        label_htmlfor="physical_activity"
        label_inside="Physical Activity"
        checked={checked_items.physical_activity}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="amusement_parks"
        input_name="activity"
        input_value="amusement_parks"
        label_htmlfor="amusement_parks"
        label_inside="Amusement Parks"
        checked={checked_items.amusement_parks}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="cooking_and_baking"
        input_name="activity"
        input_value="cooking_and_baking"
        label_htmlfor="cooking_and_baking"
        label_inside="Cooking/Baking"
        checked={checked_items.cooking_and_baking}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="childrens_activities"
        input_name="activity"
        input_value="childrens_activities"
        label_htmlfor="childrens_activities"
        label_inside="Children's Activities"
        checked={checked_items.childrens_activities}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="conventions"
        input_name="activity"
        input_value="conventions"
        label_htmlfor="conventions"
        label_inside="Conventions"
        checked={checked_items.conventions}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="festivals"
        input_name="activity"
        input_value="festivals"
        label_htmlfor="festivals"
        label_inside="Fesivals"
        checked={checked_items.festivals}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="relaxing"
        input_name="activity"
        input_value="relaxing"
        label_htmlfor="relaxing"
        label_inside="Relaxing"
        checked={checked_items.relaxing}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="art_and_culture"
        input_name="activity"
        input_value="art_and_culture"
        label_htmlfor="art_and_culture"
        label_inside="Art and Culture"
        checked={checked_items.art_and_culture}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="shopping"
        input_name="activity"
        input_value="shopping"
        label_htmlfor="shopping"
        label_inside="Shopping"
        checked={checked_items.shopping}
        onChange={handleCheckboxChange}
      />
      <Checkbox
        input_id="attractions"
        input_name="activity"
        input_value="attractions"
        label_htmlfor="attractions"
        label_inside="Attractions"
        checked={checked_items.attractions}
        onChange={handleCheckboxChange}
      />
    </div>
  );
}

export default FormActivitiesToDo;
