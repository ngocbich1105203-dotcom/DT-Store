import { useState, useEffect } from "react";

// Nhận prop user từ App.js truyền xuống
function OrderHistory({ user }) {
  const [searchInput, setSearchInput] = useState("");
  const [allOrders, setAllOrders] = useState([]); // Lưu toàn bộ kho đơn hàng
  const [foundOrders, setFoundOrders] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  // 1. Lấy dữ liệu và Tự động lọc nếu đã đăng nhập
  useEffect(() => {
    // Lưu ý: Đảm bảo key "all_orders" khớp với key bạn lưu ở trang Checkout
    const savedOrders = JSON.parse(localStorage.getItem("all_orders")) || [];
    setAllOrders(savedOrders);

    if (user?.email) {
      // Nếu đã login, tự động hiện đơn hàng của email đó
      const userOrders = savedOrders.filter(o => o.email?.toLowerCase() === user.email.toLowerCase());
      setFoundOrders(userOrders);
      setHasSearched(true);
    }
  }, [user]);

  // 2. Hàm tra cứu thủ công
  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchInput.trim().toLowerCase();

    if (!term) {
      alert("Vui lòng nhập Mã đơn, SĐT hoặc Email!");
      return;
    }

    // LOGIC TÌM KIẾM ĐA NĂNG: Mã đơn | SĐT | Email
    const results = allOrders.filter(order => 
      order.id.toString().toLowerCase() === term || 
      order.customerPhone === term || 
      order.email?.toLowerCase() === term
    );

    setFoundOrders(results);
    setHasSearched(true);
  };

  return (
    <div className="container mt-5" style={{ minHeight: '60vh' }}>
      <h2 className="text-center fw-bold mb-4 text-uppercase">Lịch sử đơn hàng</h2>

      {/* HIỂN THỊ THÔNG TIN USER ĐÃ ĐĂNG NHẬP */}
      {user ? (
        <div className="alert alert-info d-flex align-items-center shadow-sm border-0 mb-4">
          <img src={user.picture} alt="avatar" className="rounded-circle me-3" width="40" />
          <div>
            <strong>Tài khoản:</strong> {user.email} <br/>
            <small>Đang hiển thị các đơn hàng của bạn.</small>
          </div>
        </div>
      ) : (
        <div className="alert border-dashed text-center mb-4">
          Bạn chưa đăng nhập? Hãy nhập thông tin bên dưới để tra cứu.
        </div>
      )}
      
      <div className="row justify-content-center mb-5">
        <div className="col-md-7">
          <form onSubmit={handleSearch} className="input-group shadow-sm">
            <input
              type="text"
              className="form-control form-control-lg"
              placeholder="Nhập Mã đơn, SĐT hoặc Email..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button className="btn btn-primary px-4" type="submit">
              <i className="bi bi-search"></i> Tìm kiếm
            </button>
          </form>
        </div>
      </div>

      <div className="results-section">
        {hasSearched && foundOrders.length > 0 ? (
          <div className="row g-4">
            {foundOrders.map((order) => (
              <div className="col-12" key={order.id}>
                <div className="card border-0 shadow-sm mb-3">
                  <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
                    <span className="fw-bold text-primary">Mã đơn: #{order.id}</span>
                    <span className={`badge px-3 py-2 rounded-pill ${
                      order.status === 'Giao thành công' ? 'bg-success' : 'bg-warning text-dark'
                    }`}>
                      {order.status || 'Chờ xử lý'}
                    </span>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-8">
                        <h6 className="fw-bold"><i className="bi bi-box-seam me-2"></i>Sản phẩm:</h6>
                        {order.items.map((item, index) => (
                          <div key={index} className="d-flex justify-content-between border-bottom py-2">
                            <span>{item.name} <small className="text-muted">x{item.qty}</small></span>
                            <span className="fw-medium">{(item.price * item.qty).toLocaleString()}đ</span>
                          </div>
                        ))}
                      </div>
                      <div className="col-md-4 border-start text-end">
                        <p className="mb-1 text-muted small">Ngày đặt: {order.date}</p>
                        <h5 className="fw-bold text-danger mt-2">
                          Tổng: {order.totalAmount.toLocaleString()}đ
                        </h5>
                        <div className="mt-3 small">
                          <p className="mb-0 text-muted">SĐT: {order.customerPhone}</p>
                          <p className="mb-0 text-muted text-truncate">Email: {order.email || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : hasSearched && (
          <div className="text-center py-5 border rounded bg-white shadow-sm">
            <i className="bi bi-clipboard-x fs-1 text-muted"></i>
            <p className="mt-3 fs-5 text-muted">Không tìm thấy đơn hàng nào phù hợp.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;