import api from "../api";

interface Props {
  experience_data: Record<string, any>;
  fetchTripInformation?: () => void;
  trip_id: number;
}

function ExperiencesSummary({
  experience_data,
  fetchTripInformation,
  trip_id,
}: Props) {
  const delete_experience = async (experience_name: string) => {
    try {
      // this would have been a DELETE request, but it is not widely supported
      // to have a DELETE with a body - changed to POST
      const response = await api.post("/experience-delete", {
        experience_name,
        trip_id,
      });
      fetchTripInformation && fetchTripInformation(); // refresh after delete
    } catch (error) {
      console.error("Error deleting experience:", error);
    }
  };
  return (
    <div>
      {experience_data &&
        experience_data.map((experience: Record<string, any>) => (
          <div className="node parent_delete" key={`${experience.id}`}>
            <li className="flex space_between">
              <h4>{experience.experience}</h4>
              <button
                onClick={() => {
                  delete_experience(experience.experience);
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
            </li>
            <li>{experience.description}</li>
            <li>Location: {experience.location}</li>
            <li>Address: {experience.address}</li>
            <li>Cost Per Person: ${experience.cost_per_person}</li>
          </div>
        ))}
    </div>
  );
}

export default ExperiencesSummary;
