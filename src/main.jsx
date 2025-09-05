import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import ToastContextProvider from "./Contexts/ToastContext.jsx";
import Toast from "./Components/Toast/Toast";
import "../node_modules/@fortawesome/fontawesome-free/css/all.min.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContextProvider>
      <Toast />
      <App />
    </ToastContextProvider>
  </StrictMode>
);
