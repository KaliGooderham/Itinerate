import React from "react";
import { useNavigate } from "react-router-dom";
interface Props {
  type: string;
  trip_id: number;
  navigate_to: string;
  event?: React.FormEvent;
}
function ManualAddButton({ type, trip_id, navigate_to }: Props) {
  const navigate = useNavigate();
  const handleNavigation = (trip_id: number, event?: React.FormEvent) => {
    event?.preventDefault();
    navigate(navigate_to, { state: { trip_id } });
  };
  return (
    <button
      type="button"
      onClick={(event) => {
        handleNavigation(trip_id, event);
      }}
      className="button"
    >
      Add {type} Manually
    </button>
  );
}

export default ManualAddButton;
