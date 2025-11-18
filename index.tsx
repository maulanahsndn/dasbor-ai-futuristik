import React from "react";
import ReactDOM from "react-dom/client";
import App from "./src/App";
import "./index.css";

// Ambil elemen root
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root tidak ditemukan di index.html");
}

// Inisialisasi React 19+
const root = ReactDOM.createRoot(rootElement);

// Render dengan StrictMode
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
