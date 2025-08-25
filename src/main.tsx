import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter, Routes, Route } from "react-router";
import Launch from "./Launch";
import Settings from "./Settings";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<App />} />
        <Route path="/launch" element={<Launch />} />
        <Route path="/settings" element={<Settings />} />

      </Routes>

    </BrowserRouter>

  </React.StrictMode>,
);
