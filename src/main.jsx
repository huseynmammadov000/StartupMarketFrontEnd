import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { LoadingProvider } from "../LoadingContext.jsx";
import { BrowserRouter } from "react-router-dom";
import LoadingSpinner from "../LoadingSpinner.jsx";
import { ThemeProvider } from "../ThemeProvider.jsx";

import './index.css';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LoadingProvider>
        <ThemeProvider>

        <App />
        </ThemeProvider>
        <LoadingSpinner />
      </LoadingProvider>
    </BrowserRouter>
  </StrictMode>
);
