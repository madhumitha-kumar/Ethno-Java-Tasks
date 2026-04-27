import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Appointment from "./pages/Appointment";
import Doctor from "./pages/Doctor";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Doctor />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;