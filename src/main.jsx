import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Page2 from "./Page2";   // ✅ import your Page2 component
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />     {/* Home Page */}
        <Route path="/order" element={<Page2 />} />  {/* Page2 */}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
