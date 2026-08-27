import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { ClubProvider } from "./context/ClubContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ClubProvider>
        <App />
      </ClubProvider>
    </BrowserRouter>
  </StrictMode>
);