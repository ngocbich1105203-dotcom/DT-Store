import { Link, useNavigate } from "react-router-dom";

function Navbar({ cartCount, user, onLogout, setSearchTerm }) {
  const navigate = useNavigate();

  const handleSearch = (e) => {
    const value = e.target.value;
    if (setSearchTerm) {
      setSearchTerm(value);
      // Khi gõ tìm kiếm, tự động chuyển về trang chủ để hiện kết quả
      navigate("/"); 
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top">
      <div className="container">
        {/* LOGO */}
        <Link className="navbar-brand fw-bold" to="/" onClick={() => setSearchTerm && setSearchTerm("")}>
          DT Store
        </Link>
        
        {/* Ô TÌM KIẾM - Hiển thị tốt trên máy tính */}
        <div className="flex-grow-1 mx-lg-5 mx-2 d-none d-md-block">
          <div className="input-group">
            <input
              type="text"
              className="form-control form-control-sm border-0 shadow-none"
              placeholder="Bạn tìm iPhone, Macbook... ?"
              onChange={handleSearch}
              style={{ borderRadius: "20px 0 0 20px", paddingLeft: "15px" }}
            />
            <button className="btn btn-light btn-sm border-0" style={{ borderRadius: "0 20px 20px 0" }}>
              🔍
            </button>
          </div>
        </div>

        <div className="d-flex align-items-center">
          {/* MENU TRA CỨU (Ẩn chữ trên mobile cho gọn) */}
          <Link className="nav-link text-white me-3 d-none d-lg-block" to="/order-history">
            📋 Đơn hàng của tôi
          </Link>

          {/* GIỎ HÀNG */}
          <Link to="/cart" className="btn btn-outline-light me-3 btn-sm position-relative">
            🛒 {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '10px'}}>
                {cartCount}
              </span>
            )}
            <span className="d-none d-sm-inline ms-1">Giỏ hàng</span>
          </Link>

          {user ? (
            <div className="d-flex align-items-center">
              {/* QUYỀN ADMIN */}
              {user.role === "admin" && (
                <div className="d-none d-md-flex">
                  <Link className="btn btn-info btn-sm me-2 text-white" to="/admin-orders">📦 Đơn hàng</Link>
                  <Link className="btn btn-warning btn-sm me-2" to="/admin">⚙️ Kho</Link>
                </div>
              )}
              
              <button className="btn btn-danger btn-sm shadow-sm" onClick={onLogout}>
                Thoát
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm px-3">Đăng nhập</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;