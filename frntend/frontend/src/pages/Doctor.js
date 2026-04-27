import React, { useEffect, useState } from "react";
import "../style.css";

function Doctor() {

  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [doctors, setDoctors] = useState([]);

  const loadDoctors = () => {
    fetch("http://localhost:8080/doctor/all")
      .then(res => res.json())
      .then(data => setDoctors(data));
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleAddDoctor = () => {
    fetch("http://localhost:8080/doctor/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, specialization })
    })
    .then(() => {
      alert("Doctor Added ✅");
      loadDoctors();
    });
  };

  // ✅ DELETE FUNCTION
  const handleDelete = (id) => {
    fetch(`http://localhost:8080/doctor/delete/${id}`, {
      method: "DELETE"
    })
    .then(() => {
      alert("Deleted ❌");
      loadDoctors();
    });
  };

  return (
    <div>

      <div className="container">
        <h2>Add Doctor</h2>

        <input placeholder="Doctor Name" onChange={(e)=>setName(e.target.value)} />
        <input placeholder="Specialization" onChange={(e)=>setSpecialization(e.target.value)} />

        <button onClick={handleAddDoctor}>Add Doctor</button>
      </div>

      <h2>Doctors</h2>

      {doctors.map((d) => (
        <div className="card" key={d.id}>
          <p>{d.name} - {d.specialization}</p>

          {/* ✅ DELETE BUTTON */}
          <button onClick={() => handleDelete(d.id)}>Delete</button>
        </div>
      ))}

    </div>
  );
}

export default Doctor;