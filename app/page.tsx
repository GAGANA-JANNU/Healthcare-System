"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [tab, setTab] = useState("dashboard");

  // LOAD FROM LOCALSTORAGE
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    setPatients(JSON.parse(localStorage.getItem("patients") || "[]"));
    setDoctors(JSON.parse(localStorage.getItem("doctors") || "[]"));
    setAppointments(JSON.parse(localStorage.getItem("appointments") || "[]"));
  }, []);

  // FORMS
  const [p, setP] = useState({ name: "", age: "", disease: "" });
  const [d, setD] = useState({ name: "", specialization: "" });
  const [a, setA] = useState({ patient: "", doctor: "", date: "" });

  // SAVE HELPERS
  const savePatients = (data: any[]) => {
    setPatients(data);
    localStorage.setItem("patients", JSON.stringify(data));
  };

  const saveDoctors = (data: any[]) => {
    setDoctors(data);
    localStorage.setItem("doctors", JSON.stringify(data));
  };

  const saveAppointments = (data: any[]) => {
    setAppointments(data);
    localStorage.setItem("appointments", JSON.stringify(data));
  };

  // ADD PATIENT
  const addPatient = () => {
    if (!p.name || !p.age || !p.disease) return;

    const updated = [...patients, { ...p, id: Date.now() }];
    savePatients(updated);
    setP({ name: "", age: "", disease: "" });
  };

  // ADD DOCTOR
  const addDoctor = () => {
    if (!d.name || !d.specialization) return;

    const updated = [...doctors, { ...d, id: Date.now() }];
    saveDoctors(updated);
    setD({ name: "", specialization: "" });
  };

  // ADD APPOINTMENT
  const addAppointment = () => {
    if (!a.patient || !a.doctor || !a.date) return;

    const updated = [...appointments, { ...a, id: Date.now() }];
    saveAppointments(updated);
    setA({ patient: "", doctor: "", date: "" });
  };

  return (
    <div style={{ display: "flex", fontFamily: "Arial", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{ width: 220, background: "#0f172a", color: "white", padding: 20 }}>
        <h2>🏥 MedCare</h2>

        <p onClick={() => setTab("dashboard")} style={{ cursor: "pointer" }}>Dashboard</p>
        <p onClick={() => setTab("patients")} style={{ cursor: "pointer" }}>Patients</p>
        <p onClick={() => setTab("doctors")} style={{ cursor: "pointer" }}>Doctors</p>
        <p onClick={() => setTab("appointments")} style={{ cursor: "pointer" }}>Appointments</p>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: 20 }}>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div>
            <h1>Dashboard</h1>
            <p>Patients: {patients.length}</p>
            <p>Doctors: {doctors.length}</p>
            <p>Appointments: {appointments.length}</p>
          </div>
        )}

        {/* PATIENTS */}
        {tab === "patients" && (
          <div>
            <h2>Patients</h2>

            <input placeholder="Name" value={p.name}
              onChange={(e) => setP({ ...p, name: e.target.value })} />
            <input placeholder="Age" value={p.age}
              onChange={(e) => setP({ ...p, age: e.target.value })} />
            <input placeholder="Disease" value={p.disease}
              onChange={(e) => setP({ ...p, disease: e.target.value })} />

            <br />
            <button onClick={addPatient}>Add Patient</button>

            <ul>
              {patients.map((x) => (
                <li key={x.id}>{x.name} | {x.age} | {x.disease}</li>
              ))}
            </ul>
          </div>
        )}

        {/* DOCTORS */}
        {tab === "doctors" && (
          <div>
            <h2>Doctors</h2>

            <input placeholder="Name" value={d.name}
              onChange={(e) => setD({ ...d, name: e.target.value })} />
            <input placeholder="Specialization" value={d.specialization}
              onChange={(e) => setD({ ...d, specialization: e.target.value })} />

            <br />
            <button onClick={addDoctor}>Add Doctor</button>

            <ul>
              {doctors.map((x) => (
                <li key={x.id}>{x.name} | {x.specialization}</li>
              ))}
            </ul>
          </div>
        )}

        {/* APPOINTMENTS */}
        {tab === "appointments" && (
          <div>
            <h2>Appointments</h2>

            <input placeholder="Patient" value={a.patient}
              onChange={(e) => setA({ ...a, patient: e.target.value })} />
            <input placeholder="Doctor" value={a.doctor}
              onChange={(e) => setA({ ...a, doctor: e.target.value })} />
            <input placeholder="Date" value={a.date}
              onChange={(e) => setA({ ...a, date: e.target.value })} />

            <br />
            <button onClick={addAppointment}>Book Appointment</button>

            <ul>
              {appointments.map((x) => (
                <li key={x.id}>{x.patient} → {x.doctor} | {x.date}</li>
              ))}
            </ul>
          </div>
        )}

      </div>
    </div>
  );
}