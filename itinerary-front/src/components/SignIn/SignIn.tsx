import { Form } from "react-router-dom";
import FormWrapper from "../FormWrapper";
import ShortTextInput from "../ShortTextInput";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../api";
import { useAuth } from "../AuthContent/AuthContent";
function SignIn() {
  const [username, setUsername] = useState<string | null>(null);
  const [error, setError] = useState<String | null>(null);
  const [validUsername, setValidUsername] = useState<boolean>(true);
  const { login } = useAuth();
  const navigate = useNavigate();
  const validateUsername = async () => {
    setValidUsername(true);
    try {
      // what happens when the username to sign in exists in the database...
      const response = await api.post("/signin", {
        username: username,
        // must have value for an ID due to Pydantic Model
        id: -1,
      });
      const user_id = response.data.id;
      console.log(`Logging in with username: ${response.data.username}`);
      console.log(`User ID: ${user_id}`);
      // checking to ensure username is not 'null'
      if (typeof username === "string") {
        login(username, user_id);
      }
      navigate("/");
    } catch (e: any) {
      // what happens when the username does not exist in database and throws and error
      setError(e.response?.data?.detail || "An error occured.");
      console.log("error: ", { e });
      setValidUsername(false);
    }
  };
  return (
    <FormWrapper title="Sign In or Sign Up">
      {/* <h4>Sign in with Username</h4> */}
      <div className="signinup_wrapper">
        <ShortTextInput
          placeholder="Username"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        ></ShortTextInput>
        {!validUsername && <p>Invalid Username</p>}
        <div title="signinup_buttons" className="signinup_buttons">
          <button onClick={validateUsername} className="next_button">
            Sign In
          </button>
          <button
            onClick={() => {
              navigate("/create-account");
            }}
            className="next_button"
          >
            Sign Up
          </button>
        </div>
      </div>
    </FormWrapper>
  );
}

export default SignIn;
