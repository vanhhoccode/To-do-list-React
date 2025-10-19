import { useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";
import { useState, useEffect } from "react";
import "./page.css";

const userApi = "http://localhost:3000/users";

function Loggin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [users, setUsers] = useState([]); // ✅ nơi lưu danh sách user
  const navigate = useNavigate();

  // ✅ Lấy danh sách user 1 lần khi component mount
  useEffect(() => {
    fetch(userApi)
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  const handleLogin = () => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (!user) {
      alert("Invalid username or password");
    } else {
      alert("Login successful!");
      navigate("/home");
    }
  };

  const handleSignUp = (e) => {
    e.preventDefault(); // ❗ chặn reload khi click vào <a>
    navigate("/signup");
  };

  return (
    <div className="login-page">
      <div className="card">
        <h2>Login Page</h2>

        <div className="form-group">
          <label>
            <FaUser /> Username
          </label>
          <input
            value={username}
            type="text"
            placeholder="Enter your username"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>
            <FaLock /> Password
          </label>
          <input
            value={password}
            type="password"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button onClick={handleLogin}>Login</button>
        <p className="link_to_sign_up">
          You don't have account? Click{" "}
          <a href="#" onClick={handleSignUp}>
            Sign up
          </a>{" "}
          to register
        </p>
      </div>
    </div>
  );
}

export default Loggin;
