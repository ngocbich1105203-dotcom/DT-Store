import { Link, useNavigate } from "react-router-dom";

// Nhận thêm props user từ App.js
function Cart({ cart, setCart, user }) {
  const navigate = useNavigate();

  const updateQty = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (id) => {
    if (window.confirm("Bạn muốn xóa sản phẩm này khỏi giỏ hàng?")) {
      setCart(cart.filter(item => item.id !== id));
    }
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  // HÀM XỬ LÝ CHẶN ĐĂNG NHẬP
  const handleCheckout = () => {
    if (!user) {
      alert("⚠️ Vui lòng đăng nhập để thực hiện thanh toán!");
      navigate("/login"); // Chuyển hướng sang trang login
    } else {
      navigate("/checkout"); // Đã đăng nhập thì cho phép đi tiếp
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center py-5 shadow-sm bg-light rounded">
        <i className="bi bi-cart-x fs-1 text-muted"></i>
        <h3 className="mt-3">Giỏ hàng của bạn đang trống</h3>
        <p className="text-muted">Hãy chọn thêm vài sản phẩm rồi quay lại đây nhé!</p>
        <Link to="/" className="btn btn-primary px-4 mt-2">Quay lại mua sắm</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold"><i className="bi bi-bag-check-fill me-2 text-primary"></i>Giỏ hàng</h2>
        <Link to="/" className="btn btn-outline-primary btn-sm rounded-pill">← Tiếp tục mua sắm</Link>
      </div>
      
      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-3">Sản phẩm</th>
                <th className="text-center">Giá</th>
                <th className="text-center">Số lượng</th>
                <th className="text-center">Thành tiền</th>
                <th className="text-center">Xử lý</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td className="ps-3 py-3">
                    <div className="d-flex align-items-center">
                      {/* Hiển thị ảnh nhỏ cho đẹp */}
                      <img src={item.image} width="50" height="50" className="rounded border me-3 object-fit-cover" alt="" />
                      <span className="fw-bold text-dark">{item.name}</span>
                    </div>
                  </td>
                  <td className="text-center">{item.price.toLocaleString()}đ</td>
                  <td className="text-center">
                    <div className="btn-group border rounded bg-white">
                      <button onClick={() => updateQty(item.id, -1)} className="btn btn-sm btn-white border-0">-</button>
                      <span className="px-3 d-flex align-items-center fw-bold">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} className="btn btn-sm btn-white border-0">+</button>
                    </div>
                  </td>
                  <td className="text-center fw-bold text-primary">{(item.price * item.qty).toLocaleString()}đ</td>
                  <td className="text-center">
                    <button onClick={() => removeItem(item.id)} className="btn btn-link text-danger p-0 border-0">
                      <i className="bi bi-trash3 fs-5"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="row mt-4 justify-content-end">
        <div className="col-md-5">
          <div className="card p-4 shadow-sm border-0 bg-white">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-muted">Tổng giá trị:</span>
              <h4 className="mb-0 fw-bold text-danger">{totalPrice.toLocaleString()}đ</h4>
            </div>
            <hr />
            <div className="d-grid gap-2">
              {/* Thay thẻ Link bằng button để gọi hàm handleCheckout */}
              <button 
                onClick={handleCheckout} 
                className="btn btn-success btn-lg fw-bold shadow-sm py-3"
              >
                TIẾN HÀNH THANH TOÁN <i className="bi bi-arrow-right ms-2"></i>
              </button>
              <Link to="/" className="btn btn-light text-muted">Tiếp tục chọn hàng</Link>
            </div>
            
            {!user && (
              <p className="text-center mt-3 small text-warning fw-bold">
                <i className="bi bi-info-circle me-1"></i> Bạn cần đăng nhập để đặt hàng
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;