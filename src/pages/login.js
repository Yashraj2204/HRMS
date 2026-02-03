import React, { useState } from "react";


const Login = ({ setIsLoggedIn }) => {
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");


const handleLogin = () => {
if (username === "admin" && password === "admin") {
localStorage.setItem("loggedIn", "true");
setIsLoggedIn(true);
} else {
alert("Invalid Credentials");
}
};


return (
<div className="login">
<h2>HRMS Login</h2>
<input placeholder="Username" onChange={(e) => setUsername(e.target.value)} />
<input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
<button onClick={handleLogin}>Login</button>
</div>
);
};
export default Login;