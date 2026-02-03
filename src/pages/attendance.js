import React, { useEffect, useState } from "react";

const Attendance = () => {
  const [employees] = useState(
    JSON.parse(localStorage.getItem("employees")) || []
  );

  // Default selected date = today
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // Attendance stored as: { "2026-01-21": { "Employee Name": "Present" } }
  const [attendance, setAttendance] = useState(
    JSON.parse(localStorage.getItem("attendance")) || {}
  );

  // Save attendance to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  // Change attendance for a specific employee
  const handleAttendanceChange = (name, status) => {
    const dateKey = selectedDate;

    // Clone current attendance
    const dateAttendance = attendance[dateKey] ? { ...attendance[dateKey] } : {};

    // Update status for this employee
    dateAttendance[name] = status;

    // Update state
    setAttendance({ ...attendance, [dateKey]: dateAttendance });
  };

  // Get current status of an employee for selected date
  const getStatus = (name) => {
    const dateKey = selectedDate;
    return attendance[dateKey]?.[name] || "";
  };

  return (
    <div className="page">
      <h2>Attendance Management</h2>

      {/* Date selector */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Select Date:{" "}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </label>
      </div>

      {employees.length === 0 ? (
        <p className="empty-text">No employees added yet</p>
      ) : (
        <div className="attendance-list">
          {employees.map((emp, index) => (
            <div className="attendance-card" key={index}>
              <div className="attendance-info">
                <h4>{emp.name}</h4>
                <p><strong>Email:</strong> {emp.email}</p>
                <p><strong>Phone:</strong> {emp.phone}</p>
              </div>

              <div className="attendance-actions">
                {["Present", "Absent", "WFH"].map((status) => (
                  <button
                    key={status}
                    className={`status-btn ${
                      getStatus(emp.name) === status ? status.toLowerCase() : ""
                    }`}
                    onClick={() => handleAttendanceChange(emp.name, status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Attendance;
