import React, { useEffect, useState } from "react";

const Employees = () => {
  const [employees, setEmployees] = useState(
    JSON.parse(localStorage.getItem("employees")) || []
  );

  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
  });

  // Save employees to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Handle generic input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle phone input with +91 and 10-digit restriction
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, ""); // remove non-digit characters
    if (value.startsWith("91")) value = value.slice(2); // remove +91 if typed manually
    if (value.length > 10) return; // restrict to 10 digits
    setForm({ ...form, phone: value });
  };

  // Add employee
  const addEmployee = () => {
    const { name, email, phone, address, pincode } = form;

    if (!name || !email || !phone || !address || !pincode) {
      alert("All fields are required");
      return;
    }

    if (phone.length !== 10) {
      alert("Phone number must be exactly 10 digits");
      return;
    }

    const exists = employees.some(
      (emp) => emp.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      alert("Employee already exists");
      return;
    }

    // Store phone with +91 prefix
    const newEmployee = {
      ...form,
      phone: `+91${phone}`,
    };

    setEmployees([...employees, newEmployee]);

    // Reset form
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
      pincode: "",
    });
  };

  // Delete employee and clean related records
  const deleteEmployee = (index) => {
    const empName = employees[index].name;
    if (!window.confirm(`Delete employee "${empName}"?`)) return;

    const updatedEmployees = employees.filter((_, i) => i !== index);
    setEmployees(updatedEmployees);

    // Remove employee attendance
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    localStorage.setItem(
      "attendance",
      JSON.stringify(attendance.filter((a) => a.name !== empName))
    );

    // Remove employee leaves
    const leaves = JSON.parse(localStorage.getItem("leaves")) || [];
    localStorage.setItem(
      "leaves",
      JSON.stringify(leaves.filter((l) => l.name !== empName))
    );
  };

  // Filter employees by search
  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      {/* Header with Search */}
      <div className="page-header">
        <h2>Employee Master</h2>
        <input
          className="search-input"
          placeholder="Search employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Employee Form */}
      <div className="employee-form">
        <input
          className="form-control"
          name="name"
          placeholder="Employee Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="form-control"
          name="email"
          placeholder="Email ID"
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="form-control"
          name="phone"
          placeholder="+91XXXXXXXXXX"
          value={form.phone ? `+91${form.phone}` : ""}
          onChange={handlePhoneChange}
        />

        <input
          className="form-control"
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <input
          className="form-control"
          name="pincode"
          placeholder="Pin Code"
          value={form.pincode}
          onChange={handleChange}
        />

        <button onClick={addEmployee}>Add Employee</button>
      </div>

      {/* Employee List */}
      <div className="employee-list">
        {filteredEmployees.length === 0 ? (
          <p className="empty-text">No matching employees found</p>
        ) : (
          filteredEmployees.map((emp, index) => (
            <div className="employee-card" key={index}>
              <div className="employee-info">
                <h4>{emp.name}</h4>
                <p><strong>Email:</strong> {emp.email}</p>
                <p><strong>Phone:</strong> {emp.phone}</p>
                <p><strong>Address:</strong> {emp.address}</p>
                <p><strong>Pin Code:</strong> {emp.pincode}</p>
              </div>

              <button
                className="delete-btn"
                onClick={() => deleteEmployee(index)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Employees;

