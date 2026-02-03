import React, { useEffect, useState } from "react";

const Leave = () => {
  const [employees] = useState(
    JSON.parse(localStorage.getItem("employees")) || []
  );

  const [form, setForm] = useState({
    employeeName: "",
    leaveType: "Sick",
    startDate: "",
    endDate: "",
  });

  const [leaves, setLeaves] = useState(
    JSON.parse(localStorage.getItem("leaves")) || []
  );

  useEffect(() => {
    localStorage.setItem("leaves", JSON.stringify(leaves));
  }, [leaves]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const applyLeave = () => {
    const { employeeName, leaveType, startDate, endDate } = form;

    if (!employeeName || !startDate || !endDate) {
      alert("Please fill all required fields");
      return;
    }

    const newLeave = {
      employeeName,
      leaveType,
      startDate,
      endDate,
      status: "Pending", // always pending for HR approval
    };

    setLeaves([...leaves, newLeave]);

    setForm({
      employeeName: "",
      leaveType: "Sick",
      startDate: "",
      endDate: "",
    });

    alert("Leave applied successfully!");
  };

  return (
    <div className="page">
      <h2>Leave Management</h2>

      <div className="leave-form">
        <select
          className="form-control"
          name="employeeName"
          value={form.employeeName}
          onChange={handleChange}
        >
          <option value="">Select Employee</option>
          {employees.map((emp, idx) => (
            <option key={idx} value={emp.name}>
              {emp.name}
            </option>
          ))}
        </select>

        <select
          className="form-control"
          name="leaveType"
          value={form.leaveType}
          onChange={handleChange}
        >
          <option value="Sick">Sick Leave</option>
          <option value="Casual">Casual Leave</option>
          <option value="WFH">Work From Home</option>
        </select>

        <input
          type="date"
          name="startDate"
          className="form-control"
          value={form.startDate}
          onChange={handleChange}
        />

        <input
          type="date"
          name="endDate"
          className="form-control"
          value={form.endDate}
          onChange={handleChange}
        />

        <button onClick={applyLeave}>Apply Leave</button>
      </div>

      {/* Show applied leaves */}
      <div className="leave-list">
        {leaves
          .filter((l) => l.employeeName === form.employeeName)
          .map((l, idx) => (
            <div key={idx} className="leave-card">
              <p><strong>Type:</strong> {l.leaveType}</p>
              <p><strong>From:</strong> {l.startDate}</p>
              <p><strong>To:</strong> {l.endDate}</p>
              <p><strong>Status:</strong> {l.status}</p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Leave;



