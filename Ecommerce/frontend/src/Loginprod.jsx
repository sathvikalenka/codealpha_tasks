import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
function Loginprod() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    password: ""
  });
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/login",
        data
      );
      if (res.data.user) {
        localStorage.setItem(
          "user",
          JSON.stringify(res.data.user)
        );
        localStorage.setItem(
          "token",
          res.data.token
        );
        navigate("/");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      alert("Login Failed");
    }
  };
  return (
    <div className="container">
      <h1>Login</h1>
      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setData({
            ...data,
            email: e.target.value
          })
        }
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setData({
            ...data,
            password: e.target.value
          })
        }
      />
      <button onClick={handleLogin}>
        Login
      </button>
      <p>
        Don't have an account?
        <Link to="/register"> Register</Link>
      </p>
    </div>
  );
}

export default Loginprod;