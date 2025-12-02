// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/app.css"; // global + theme
import "./styles/navbar.css";
import "./styles/sidebar.css";
import "./styles/markdown.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
