// should include a header, footer, some basic information in the middle, and
// then a way to get to where the user will input their information
// import "../App.css";
import NavigationButton from "../components/Buttons/NavigationButton";
import api from "../api";
function HomePage() {
  api.get("/");
  return (
    <div className="main_div">
      <img
        // src="/guy_on_mountain.jpg"
        src="europe.jpeg"
        className="homepage_pic px-6 darkened_img"
        alt="Guy on Mountain"
      />
      <div className="absolute home_page_text">
        <h1>
          Make planning a trip <i>stress-free</i> and <i>enjoyable</i> - like it
          is meant to be
        </h1>
        <p className="always_white">
          The AI-assisted itinerary generation tool which saves time, money, and
          stress when planning vacations.
        </p>
        <NavigationButton
          text="Start Planning"
          endpoint="/add-trip"
          className="start_button"
        />
      </div>
    </div>
  );
}

export default HomePage;
