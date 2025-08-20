import { useLocation } from "react-router-dom";
import { useEffect } from "react";

export function MountChecks() {
  const location = useLocation();
  useEffect(() => {
    console.log("use effect running");
    if (
      location.pathname != "/flight-options" &&
      location.pathname != "/confirm-flight"
    ) {
      if (localStorage.getItem("flight_options_generated")) {
        console.log("Removing Flight Options from LocalStorage...");
        localStorage.removeItem("flight_options_generated");
        localStorage.removeItem("flight_options");
        console.log("Removed.");
      }
    }
  }, [location]);
}
