import { use, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import "./page.css";

const userApi = "http://localhost:3000/users";

function Signup() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
            alert("Vui lòng nhập đầy đủ thông tin");
            return;
        }

        //hàm kiểm tra email 
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert("Email không hợp lệ");
            return;
        }
        if (password !== confirmPassword) {
            alert("Mật khẩu không khớp");
            return;
        }

        try {
            const res = await fetch(userApi);
            const users = await res.json();

            const isExist = users.some(
                (u) => u.username === username || u.email === email
            );
            if (isExist) {
                alert("Username hoặc email đã tồn tại");
                return;
            }

            const newUser = {username, email, password};
                await fetch(userApi, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(newUser),
                });

                alert("Đăng ký thành công!");
                navigate("/");
           
        }catch (err) {
            console.error("Error during sign up:", err);
            alert("Đã có lỗi xảy ra. Vui lòng thử lại sau.");
        }
    };
    return (
        <div className="signup-page">
            <div className="card">
                <h2>Sign Up</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="">
                            <FaUser /> Username
                        </label>
                        <input type="text" placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)} 
                        />
                    </div>
                    <div className="form-group">
                        <label>
                        <FaEnvelope /> Email
                        </label>
                        <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                        <FaLock /> Password
                        </label>
                        <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>
                        <FaLock /> Confirm Password
                        </label>
                        <input
                        type="password"
                        placeholder="Confirm password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit">Sign Up</button>
                    </form>
                <p className="link_to_sign_up">
                    Already have an account?{" "}
                    <a href="#" onClick={() => navigate("/")}>
                        Login
                    </a>
                </p>
            </div>
     ;   </div>
    )
}

export default Signup;
