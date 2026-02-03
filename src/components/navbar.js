import React from "react";
import "./navbar.css";

const Navbar = ({ setPage, logout }) => {
  return (
    <div className="navbar">
      <button onClick={() => setPage("employees")}>Employees</button>
      <button onClick={() => setPage("attendance")}>Attendance</button>
      <button onClick={() => setPage("leave")}>Leave</button>
      <button className="logout" onClick={logout}>Logout</button>
    </div>
  );
};

export default Navbar;
