import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import Router from "./Router";
import MusicProvider from "./components/MusicProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <MusicProvider>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </MusicProvider>
  </StrictMode>
);
