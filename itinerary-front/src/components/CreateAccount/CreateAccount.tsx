import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BackButton from "../BackButton";
import api from "../../api";
import ShortTextInput from "../ShortTextInput";
import FormWrapper from "../FormWrapper";

function CreateAccount() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [username_created, setUsernameCreated] = useState<boolean>(false);
  const [error, setError] = useState<String | null>(null);
  const navigateHome = () => {
    navigate("/");
  };

  const check_username = async () => {
    setUsernameCreated(false);
    setError(null);
    try {
      const response = await api.post("/create-account", {
        username: username,
      });
      //   response.status == 201 && setUsernameCreated(true);
      response.status == 201 && navigateHome();
    } catch (e: any) {
      setError(e.response?.data?.detail || "An error occured.");
      console.log("error: ", { e });
    }
  };

  return (
    <FormWrapper title="Create Account">
      <div className="signinup_wrapper">
        <BackButton text="Back" />
        <ShortTextInput
          placeholder="Username"
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        ></ShortTextInput>
        <button onClick={check_username} className="signinup_buttons">
          Create Account
        </button>
        {error && <p>Username taken.</p>}
      </div>
    </FormWrapper>
  );
}

export default CreateAccount;
