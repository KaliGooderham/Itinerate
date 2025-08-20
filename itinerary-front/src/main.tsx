import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import AuthContent from "./components/AuthContent/index.tsx";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  // strict mode causes it to get mounted and unmounted twice, causing useEffects to run twice
  // <StrictMode>
  //   <AuthContent>
  //     <App />
  //   </AuthContent>
  // </StrictMode>

  <AuthContent>
    <App />
  </AuthContent>
);
