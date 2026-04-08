import { useState } from "react";
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const navigate = useNavigate();
  
  // State cho Form đăng nhập thủ công của Admin
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  // --- XỬ LÝ ĐĂNG NHẬP GOOGLE (Dành cho khách/admin) ---
  const handleGoogleSuccess = (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential);
    const userData = {
      name: details.name,
      email: details.email,
      picture: details.picture,
      role: details.email === "email-cua-ban@gmail.com" ? "admin" : "user" 
    };
    loginFinalize(userData);
  };

  // --- XỬ LÝ ĐĂNG NHẬP THỦ CÔNG (Dành cho Admin) ---
  const handleAdminLogin = (e) => {
    e.preventDefault();
    // Bạn có thể đặt cứng tài khoản admin ở đây hoặc kiểm tra trong mảng user
    if (adminEmail === "admin@gmail.com" && adminPassword === "123456") {
      const userData = {
        name: "Quản trị viên",
        email: adminEmail,
        role: "admin"
      };
      loginFinalize(userData);
    } else {
      alert("Sai tài khoản hoặc mật khẩu Admin!");
    }
  };

  // Hàm dùng chung để lưu dữ liệu và chuyển hướng
  const loginFinalize = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    
    // Lưu vào danh sách thống kê nếu là người mới
    const allUsers = JSON.parse(localStorage.getItem("all_users")) || [];
    if (!allUsers.find(u => u.email === userData.email)) {
      allUsers.push(userData);
      localStorage.setItem("all_users", JSON.stringify(allUsers));
    }

    alert(`Chào mừng ${userData.name}!`);
    navigate(userData.role === "admin" ? "/admin" : "/");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg border-0 p-4 bg-white text-center">
            <h2 className="fw-bold mb-4">Đăng nhập</h2>

            {/* PHẦN 1: ĐĂNG NHẬP GOOGLE (CHO KHÁCH) */}
            <div className="mb-4">
              <p className="text-muted small">Khuyến khích cho khách hàng</p>
              <div className="d-flex justify-content-center">
                <GoogleLogin 
                  onSuccess={handleGoogleSuccess} 
                  onError={() => alert("Lỗi Google Login")}
                />
              </div>
            </div>

            <div className="d-flex align-items-center my-3">
              <hr className="flex-grow-1" />
              <span className="mx-2 text-muted small">HOẶC ADMIN</span>
              <hr className="flex-grow-1" />
            </div>

            {/* PHẦN 2: FORM ĐĂNG NHẬP THỦ CÔNG (CHO ADMIN) */}
            <form onSubmit={handleAdminLogin} className="text-start">
              <div className="mb-3">
                <label className="form-label small fw-bold">Email Admin</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="admin@gmail.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label small fw-bold">Mật khẩu</label>
                <input 
                  type="password" 
                  className="form-control" 
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required 
                />
              </div>
              <button type="submit" className="btn btn-dark w-100 py-2">
                Đăng nhập hệ thống
              </button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;