// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:3000/users/login", {
//         email,
//         password,
//       });

//       if (res.data.token) {
//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("user", JSON.stringify(res.data.userdata));

//         // Navigate to different dashboards based on role
//         const role = res.data.userdata.role;
//         if (role === "admin") {
//           navigate("/admin/dashboard");
//         } else {
//           navigate("/customer/dashboard");
//         }
//       } else {
//         setMessage("Invalid login attempt");
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Error logging in");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           required
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <br />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           required
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <br />
//         <button type="submit">Login</button>
//         <p>{message}</p>
//       </form>
//     </div>
//   );
// };

// export default Login;

import "../assets/css/loginsignup.css"
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/users/login",
        { email, password },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Check if token and userdata exist
      const { token, userdata, message } = res.data;

      if (token && userdata) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userdata));

        // Navigate based on role
        if (userdata.role === "admin") {
          navigate("/admin/dashboard");
        } else {
          navigate("/customer/dashboard");
        }
      } else {
        setMessage(message || "Invalid login response");
      }
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setMessage(
        err.response?.data?.message || "Error connecting to server. Try again."
      );
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
        {message && <p style={{ color: "red" }}>{message}</p>}
      </form>
    </div>
  );
};

export default Login;
