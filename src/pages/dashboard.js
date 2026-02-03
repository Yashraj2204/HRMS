import React, { useState } from "react";
import Navbar from "../components/navbar";
import Employees from "./employee";
import Attendance from "./attendance";
import Leave from "./leave";

const Dashboard = ({ setIsLoggedIn }) => {
  const [page, setPage] = useState("employees");

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
  };

  return (
    <div>
      <Navbar setPage={setPage} logout={logout} />

      {page === "employees" && <Employees />}
      {page === "attendance" && <Attendance />}
      {page === "leave" && <Leave />}
    </div>
  );
};

export default Dashboard;
