import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
// import "../../App.css";
import { useAuth } from "../AuthContent/AuthContent";
import MenuDropdown from "./MenuDropdown";

function Navbar() {
  const { user, user_id, login, logout } = useAuth();
  return (
    <nav className="flex navbar">
      <div className="center inline flex space_between width" id="nav_ul">
        <li className="width30 navbar_section">
          <Link to="/" className="link">
            Home
          </Link>
        </li>
        <div
          className="inline width30 text_align_center navbar_section"
          id="nav_div"
        >
          <li>
            <Link to="/trips" className="link">
              Trips
            </Link>
          </li>
          <li>
            <Link to="/reviews" className="link">
              Reviews
            </Link>
          </li>
          <li>
            <Link to="/inspiration" className="link">
              Inspiration
            </Link>
          </li>
        </div>
        <li className="width30 text_align_right">
          {user ? (
            <div className="flex navbar_section justify_right">
              {/* <ThemeSwitch /> */}
              <div className="flex">
                <span>Welcome, {user}</span>
                <MenuDropdown />
              </div>

              {/* <button id="signout" onClick={logout}>
                Sign Out
              </button> */}
            </div>
          ) : (
            <Link to="/signin" className="link">
              Sign In
            </Link>
          )}
        </li>
      </div>
    </nav>
  );
}

export default Navbar;
