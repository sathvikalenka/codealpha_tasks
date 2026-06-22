import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
function Registerprod() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const handleRegister = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/register",
        data
      );
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert("Registration Failed");
    }
  };
  return (
    <div className="container">
      <h1>Register</h1>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) =>
          setData({
            ...data,
            name: e.target.value
          })
        }
      />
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
      <button onClick={handleRegister}>
        Register
      </button>
      <p>
        Already have an account?
        <Link to="/login"> Login</Link>
      </p>
    </div>
  );
}

export default Registerprod;