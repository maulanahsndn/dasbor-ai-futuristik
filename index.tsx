import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./components/ThemeProvider";

// Import Firebase initialization
import "./services/firebase";

// Pastikan CSS global masuk di sini
import "./index.css";

// Ambil elemen root
const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root tidak ditemukan di index.html");
}

// Inisialisasi React 19+
const root = ReactDOM.createRoot(rootElement);

// Render dengan ThemeProvider + StrictMode
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
