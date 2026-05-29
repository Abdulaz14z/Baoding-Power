import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
import "./styles/responsive.css";
import { initTilt3D } from "./utils/tilt3d.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Progressive enhancement for desktop hover
initTilt3D();
