import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ← ADDED
import App from "./App.tsx";
import "./index.css";
import emailjs from "@emailjs/browser";

// Initialize EmailJS (Vite way - safer)
emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
