import { useState } from "react";
import { useNavigate } from "react-router-dom";
import qrImage from "../assets/images/qr_code.jpg"; 

function Checkout({ cart, setCart }) {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("COD");

  // --- 1. THÊM STATE ĐỂ QUẢN LÝ FORM ---
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    note: ""
  });
  
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const confirmOrder = (e) => {
    e.preventDefault();
    
    // --- 2. TẠO ĐỐI TƯỢNG ĐƠN HÀNG HOÀN CHỈNH ---
    const orderData = {
      id: `DH${Date.now()}`, // Mã đơn hàng tự động
      customer: formData.fullName,
      phone: formData.phone,
      address: formData.address,
      note: formData.note,
      items: cart, // Danh sách sản phẩm đã mua
      total: total,
      payment: paymentMethod,
      date: new Date().toLocaleString("vi-VN"),
      status: "Chờ xử lý"
    };

    // --- 3. LƯU VÀO LOCALSTORAGE ---
    // Lấy danh sách cũ ra, thêm đơn mới vào đầu mảng, rồi lưu lại
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([orderData, ...existingOrders]));
    
    alert(`Đặt hàng thành công! Mã đơn của bạn là: ${orderData.id}`);
    setCart([]); 
    navigate("/"); 
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-md-8">
          <div className="card p-4 shadow-sm border-0">
            <h3 className="mb-4 fw-bold">Thông tin thanh toán</h3>
            <form onSubmit={confirmOrder}>
              <div className="mb-3">
                {/* --- 4. LIÊN KẾT INPUT VỚI STATE --- */}
                <input 
                  type="text" className="form-control mb-2" placeholder="Họ tên" required 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                />
                <input 
                  type="text" className="form-control mb-2" placeholder="Số điện thoại" required 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
                <input 
                  type="text" className="form-control mb-2" placeholder="Địa chỉ" required 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
                <textarea 
                  className="form-control mb-2" placeholder="Ghi chú (Không bắt buộc)" rows="2"
                  value={formData.note}
                  onChange={(e) => setFormData({...formData, note: e.target.value})}
                ></textarea>
              </div>

              <h5 className="mt-4 mb-3 fw-bold">Chọn phương thức thanh toán</h5>
              <div className="list-group mb-3">
                <label className={`list-group-item d-flex gap-3 align-items-center ${paymentMethod === "COD" ? "bg-light" : ""}`}>
                  <input 
                    className="form-check-input flex-shrink-0" 
                    type="radio" name="payment" value="COD" 
                    checked={paymentMethod === "COD"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>
                    <strong>💵 Thanh toán tiền mặt (COD)</strong>
                    <small className="d-block text-muted">Thanh toán khi nhận được hàng</small>
                  </span>
                </label>
                <label className={`list-group-item d-flex gap-3 align-items-center ${paymentMethod === "QR" ? "bg-light" : ""}`}>
                  <input 
                    className="form-check-input flex-shrink-0" 
                    type="radio" name="payment" value="QR" 
                    checked={paymentMethod === "QR"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>
                    <strong>📱 Thanh toán qua mã QR</strong>
                    <small className="d-block text-muted">Chuyển khoản nhanh qua Sacombank</small>
                  </span>
                </label>
              </div>

              {paymentMethod === "QR" && (
                <div className="text-center p-3 border rounded bg-white">
                  <p className="mb-2 small fw-bold">Quét mã để thanh toán: <span className="text-danger">{total.toLocaleString()}đ</span></p>
                  <img 
                    src={qrImage} 
                    alt="QR Payment"
                    className="img-fluid border shadow-sm rounded"
                    style={{ maxWidth: "300px" }}
                  />
                  <div className="mt-3 p-3 border rounded bg-light text-start">
                    <p className="mb-1">Tên tài khoản: <b>NGUYEN NGUYEN HONG NGOC BICH</b></p>
                    <p className="mb-1">Số tài khoản: <b>060277074438</b></p>
                    <p className="mb-0">Ngân hàng: <b>Sacombank</b></p>
                  </div>
                </div>
              )}

              <button className="btn btn-success w-100 btn-lg mt-4 shadow-sm">Xác nhận thanh toán</button>
            </form>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow-sm border-0 bg-dark text-white sticky-top" style={{ top: "20px" }}>
            <h5 className="mb-3">Tóm tắt đơn hàng</h5>
            <div className="d-flex flex-column gap-2 mb-3">
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between small">
                  <span>{item.name} x {item.qty}</span>
                  <span>{(item.price * item.qty).toLocaleString()}đ</span>
                </div>
              ))}
            </div>
            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5">
              <span>Tổng cộng:</span>
              <span className="text-warning">{total.toLocaleString()}đ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;