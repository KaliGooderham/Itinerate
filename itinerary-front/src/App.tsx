import HomePage from "./pages/HomePage";
import UserTripInfo from "./pages/UserTripInfo";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import TripSummaryPage from "./pages/TripSummaryPage";
import FlightOptions from "./pages/FlightOptions";
import SignIn from "./components/SignIn";
import CreateAccount from "./components/CreateAccount";
import AddTrip from "./components/AddTrip";
import ConfirmFlight from "./pages/ConfirmFlight";
import Hotels from "./pages/Hotels";
import Experiences from "./pages/Experiences";
import Trip from "./pages/Trip";
import ManualFlight from "./pages/ManualFlight";
import HotelOptions from "./pages/HotelOptions";
import HotelDetails from "./pages/HotelDetails";
import ConfirmHotel from "./pages/ConfirmHotel";
import ManualStay from "./pages/ManualStay";
import ExperienceOptions from "./pages/ExperienceOptions";
import ManualExperience from "./pages/ManualExperience";
import Inspiration from "./pages/Inspiration";
import { MountChecks } from "./hooks/MountChecks";
function AppRoutes() {
  MountChecks();

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trips" element={<UserTripInfo />} />
        <Route path="/trip-summary" element={<TripSummaryPage />} />
        <Route path="/flight-options" element={<FlightOptions />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/confirm-flight" element={<ConfirmFlight />} />
        <Route path="/add-trip" element={<AddTrip />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route
          path="/experience-options/:trip_id"
          element={<ExperienceOptions />}
        />
        <Route
          path="/manual-experience/:trip_id"
          element={<ManualExperience />}
        />
        <Route path="/experiences/:trip_id" element={<Experiences />} />
        <Route path="/trip/:trip_id" element={<Trip />} />
        <Route path="/manual-flight" element={<ManualFlight />} />
        <Route path="/hotel-options" element={<HotelOptions />} />
        <Route path="/hotel-details" element={<HotelDetails />} />
        <Route path="/confirm-stay" element={<ConfirmHotel />} />
        <Route path="/manual-stays" element={<ManualStay />} />
        <Route path="/inspiration" element={<Inspiration />} />
      </Routes>
    </>
  );
}
function App() {
  // npm i --save-dev @types/node
  // const dotenv = require("dotenv");
  // dotenv.config();

  // console.log(process.env.API_KEY);
  // const location = useLocation();
  // console.log(location);
  // useEffect(() => {
  //   if (
  //     location.pathname != "/flight-options" &&
  //     location.pathname != "/confirm-flight"
  //   ) {
  //     localStorage.removeItem("flight_options_generated");
  //     localStorage.removeItem("flight_options");
  //   }
  // }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
