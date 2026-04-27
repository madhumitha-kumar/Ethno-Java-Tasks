import React, { useEffect, useState } from "react";
import "../style.css";

function Appointment() {

  const [patientName, setPatientName] = useState("");
  const [doctorName, setDoctorName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const loadAppointments = () => {
    fetch("http://localhost:8080/appointments/all")
      .then(res => res.json())
      .then(data => setAppointments(data));
  };

  const loadDoctors = () => {
    fetch("http://localhost:8080/doctor/all")
      .then(res => res.json())
      .then(data => setDoctors(data));
  };

  useEffect(() => {
    loadAppointments();
    loadDoctors();
  }, []);

  const handleBook = () => {
    fetch("http://localhost:8080/appointments/book", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientName, doctorName, date, time })
    })
    .then(() => {
      alert("Booked ✅");
      loadAppointments();
    });
  };

  // ✅ DELETE FUNCTION
  const handleDelete = (id) => {
    fetch(`http://localhost:8080/appointments/delete/${id}`, {
      method: "DELETE"
    })
    .then(() => {
      alert("Deleted ❌");
      loadAppointments();
    });
  };

  return (
    <div>

      <div className="container">
        <h2>Book Appointment</h2>

        <input placeholder="Patient Name" onChange={(e)=>setPatientName(e.target.value)} />

        <select onChange={(e)=>setDoctorName(e.target.value)}>
          <option>Select Doctor</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.name}>
              {d.name} ({d.specialization})
            </option>
          ))}
        </select>

        <input type="date" onChange={(e)=>setDate(e.target.value)} />
        <input type="time" onChange={(e)=>setTime(e.target.value)} />

        <button onClick={handleBook}>Book</button>
      </div>

      <h2>Appointments</h2>

      {appointments.map((a) => (
        <div className="card" key={a.id}>
          <p><b>Patient:</b> {a.patientName}</p>
          <p><b>Doctor:</b> {a.doctorName}</p>
          <p><b>Date:</b> {a.date}</p>
          <p><b>Time:</b> {a.time}</p>

          {/* ✅ DELETE BUTTON */}
          <button onClick={() => handleDelete(a.id)}>Delete</button>
        </div>
      ))}

    </div>
  );
}

export default Appointment;