import { useLocation } from "react-router-dom";
import api from "../api";
import { useEffect, useState } from "react";
import FormWrapper from "../components/FormWrapper";
import BackButton from "../components/BackButton";
import { useNavigate } from "react-router-dom";

type Experience = {
  experience: string;
  description: string;
  location: string;
  address: string;
  cost_per_person: number;
};

function ExperienceOptions() {
  const location = useLocation();
  const navigate = useNavigate();
  const trip_id = Number(location.state?.trip_id) || -1;
  const [experience_list, setExperienceList] = useState<Record<string, any>>();

  const [selected_experiences, setSelectedExperiences] = useState<
    Array<Experience>
  >([]);

  const fetchAddedExperiences = async () => {
    try {
      const response = await api.get(`/current-experiences/${trip_id}`);
      const current_experiences = response.data.experiences;
      //   console.log("Current Experiences: ", current_experiences);
      current_experiences.map((experience: Experience) => {
        setSelectedExperiences((prev) => [...prev, experience]);
      });
    } catch (error) {
      console.error(`Error reaching database: ${error}`);
    }
  };

  const generateExperiences = async () => {
    try {
      const response = await api.post(`/experience-options/${trip_id}`);
      setExperienceList(response.data);
    } catch (error) {
      console.error(`Error generating experiences: ${error}`);
    }
  };

  // submitting information to database
  // when submitting multiple items, they much be in the same dictionary/json
  // there must also be a separate Pydantic model to accept these values in main.py
  const submitExperiences = async () => {
    try {
      const response = await api.post("/confirm-experiences", {
        experiences: selected_experiences,
        trip_id: trip_id,
      });
      console.log(response.data);
      navigate(`/trip/${trip_id}`);
      // navigate to where?
    } catch (error) {
      console.error(`Error submitting experiences: ${error}`);
    }
  };

  useEffect(() => {
    generateExperiences();
    fetchAddedExperiences();
  }, []);

  useEffect(() => {
    selected_experiences && console.log(selected_experiences);
  }, [selected_experiences]);

  return (
    <div className="flex center_content">
      <div className="width">
        <div>
          <h2>Experiences</h2>
          {experience_list &&
            experience_list.map((experience: Experience) => (
              <div className="node text_align_left">
                <div className="underline">
                  <li>
                    <h4>{experience.experience}</h4>
                  </li>
                  <li>{experience.description}</li>
                  <li>Location: {experience.location}</li>
                  <li>Address: {experience.address}</li>
                  <li>Cost Per Person: ${experience.cost_per_person}</li>
                </div>

                {/* if checked, add to the list. if unchecked, unadd from list. */}
                <div
                  key={experience.experience}
                  className="add_experiences_margin"
                >
                  <label>
                    <input
                      type="checkbox"
                      // 'some' is a method for arrays that returns true if any item matches the given condition
                      // in this case, if any exp (experience) in the selected_experiences list has an experience that matches the current
                      // experience.experience, then it will return true (and "checked" will be true)
                      checked={selected_experiences.some(
                        (exp) => exp.experience === experience.experience
                      )}
                      // where e is an event, this checks if the box that just got changed is checked/unchecked
                      // if checked, we can add the value to the selected_experiences array
                      // if unchecked, we have to filter that experience out of the array
                      onChange={(e) => {
                        if (e.target.checked) {
                          // Add to selected list
                          setSelectedExperiences((prev) => [
                            ...prev,
                            experience,
                          ]);
                        } else {
                          // Remove from selected list
                          setSelectedExperiences((prev) =>
                            prev.filter(
                              (exp) => exp.experience !== experience.experience
                            )
                          );
                        }
                      }}
                    />
                    Add to Experiences
                  </label>
                </div>
              </div>
            ))}
          <div className="flex space_between">
            <BackButton text="Back" />
            <button
              type="button"
              onClick={submitExperiences}
              className="next_button"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExperienceOptions;
