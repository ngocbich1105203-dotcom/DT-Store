import React, { useState } from 'react';

function CheckOut({ cart, setCart, user }) {
  const [phoneInput, setPhoneInput] = useState("");
  const [address, setAddress] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  
  const [showQRModal, setShowQRModal] = useState(false);
  const [tempOrder, setTempOrder] = useState(null);

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.qty), 0);

  const handleOrder = (e) => {
    e.preventDefault();

    if (!phoneInput || !address) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng!");
      return;
    }

    const orderData = {
      id: "DH" + Math.floor(100000 + Math.random() * 900000),
      email: user ? user.email : guestEmail,
      customerPhone: phoneInput,
      customerName: user ? user.name : "Khách vãng lai",
      address: address,
      items: cart,
      totalAmount: totalPrice,
      payment: paymentMethod,
      status: "Chờ xử lý",
      date: new Date().toLocaleString()
    };

    if (paymentMethod === "QR") {
      setTempOrder(orderData);
      setShowQRModal(true); // Hiện modal chứa ảnh QR của bạn
    } else {
      saveOrderToStorage(orderData);
    }
  };

  const saveOrderToStorage = (order) => {
    const existingOrders = JSON.parse(localStorage.getItem("all_orders")) || [];
    localStorage.setItem("all_orders", JSON.stringify([order, ...existingOrders]));

    setCart([]);
    localStorage.removeItem("cart");
    alert("Đặt hàng thành công! Vui lòng kiểm tra lịch sử đơn hàng.");
    window.location.href = "/order-history";
  };

  return (
    <div className="container mt-4 mb-5">
      {/* --- MODAL QUÉT MÃ QR CÁ NHÂN --- */}
      {showQRModal && (
        <div className="modal-overlay position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-75 d-flex align-items-center justify-content-center" style={{ zIndex: 9999 }}>
          <div className="card p-4 shadow-lg text-center" style={{ maxWidth: '400px', borderRadius: '15px', border: 'none' }}>
            <h5 className="fw-bold text-primary mb-3">QUÉT MÃ THANH TOÁN</h5>
            <p className="small mb-1 text-muted">Vui lòng quét mã và chuyển đúng số tiền:</p>
            <h4 className="text-danger fw-bold mb-3">{totalPrice.toLocaleString()}đ</h4>
            
            {/* SỬ DỤNG HÌNH ẢNH QR CỦA BẠN TẠI ĐÂY */}
            {/* Đảm bảo bạn đã bỏ ảnh vào thư mục public/img_products/qr-cua-minh.png */}
            <img 
              src="/img_products/qr_code.JPG" 
              alt="Mã QR cá nhân" 
              className="img-fluid border p-2 mb-3 bg-white shadow-sm"
              style={{ borderRadius: '10px', maxHeight: '250px' }}
            />
            
            <div className="alert alert-warning py-2 small text-start border-0 shadow-sm">
              <div className="mb-1"><strong>Chủ tài khoản:</strong> NGUYEN NGUYEN HONG NGOC BICH</div>
              <div className="mb-1"><strong>Nội dung CK:</strong> <span className="text-danger fw-bold">{tempOrder?.id}</span></div>
              <p className="mb-0 mt-2 text-muted italic" style={{ fontSize: '11px' }}>
                * Lưu ý: Ghi đúng mã đơn hàng để chúng tôi duyệt đơn nhanh nhất.
              </p>
            </div>

            <button className="btn btn-success w-100 fw-bold py-2 mb-2 shadow-sm" onClick={() => saveOrderToStorage(tempOrder)}>
              TÔI ĐÃ CHUYỂN KHOẢN XONG
            </button>
            <button className="btn btn-link text-muted btn-sm text-decoration-none" onClick={() => setShowQRModal(false)}>Quay lại chỉnh sửa</button>
          </div>
        </div>
      )}

      <h2 className="fw-bold mb-4 text-center text-uppercase text-primary">Xác nhận thanh toán</h2>
      
      <div className="row g-4">
        <div className="col-md-7">
          <form onSubmit={handleOrder} className="card p-4 shadow-sm border-0 rounded-4">
            <h5 className="mb-4 fw-bold text-dark border-bottom pb-2">
              <i className="bi bi-geo-alt-fill me-2 text-primary"></i>Thông tin nhận hàng
            </h5>
            
            {!user && (
              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">Email nhận thông báo</label>
                <input 
                  type="email" className="form-control form-control-lg border-2 shadow-none" 
                  placeholder="name@example.com"
                  value={guestEmail} onChange={(e) => setGuestEmail(e.target.value)} required 
                />
              </div>
            )}

            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Số điện thoại liên hệ</label>
              <input 
                type="text" className="form-control form-control-lg border-2 shadow-none" 
                placeholder="Nhập SĐT để nhận hàng và tra cứu"
                value={phoneInput} onChange={(e) => setPhoneInput(e.target.value)} required 
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-secondary">Địa chỉ giao hàng chi tiết</label>
              <textarea 
                className="form-control border-2 shadow-none" rows="3" 
                placeholder="Số nhà, tên đường, quận/huyện..."
                value={address} onChange={(e) => setAddress(e.target.value)} required
              ></textarea>
            </div>

            <h5 className="mb-3 fw-bold text-dark border-bottom pb-2">
              <i className="bi bi-credit-card-2-back-fill me-2 text-primary"></i>Phương thức thanh toán
            </h5>
            <div className="d-flex gap-3 mb-4">
              <div 
                className={`card p-3 flex-fill text-center cursor-pointer border-2 transition-all shadow-sm ${paymentMethod === 'COD' ? 'border-primary bg-primary bg-opacity-10' : 'border-light'}`}
                onClick={() => setPaymentMethod('COD')}
                style={{ cursor: 'pointer', transition: '0.2s' }}
              >
                <i className={`bi bi-cash-coin fs-2 ${paymentMethod === 'COD' ? 'text-primary' : 'text-secondary'}`}></i>
                <div className={`small fw-bold mt-2 ${paymentMethod === 'COD' ? 'text-primary' : 'text-secondary'}`}>Tiền mặt (COD)</div>
              </div>
              <div 
                className={`card p-3 flex-fill text-center cursor-pointer border-2 transition-all shadow-sm ${paymentMethod === 'QR' ? 'border-primary bg-primary bg-opacity-10' : 'border-light'}`}
                onClick={() => setPaymentMethod('QR')}
                style={{ cursor: 'pointer', transition: '0.2s' }}
              >
                <i className={`bi bi-qr-code-scan fs-2 ${paymentMethod === 'QR' ? 'text-primary' : 'text-secondary'}`}></i>
                <div className={`small fw-bold mt-2 ${paymentMethod === 'QR' ? 'text-primary' : 'text-secondary'}`}>Quét mã QR</div>
              </div>
            </div>

            <button type="submit" className="btn btn-danger btn-lg w-100 fw-bold py-3 shadow border-0 rounded-3">
              {paymentMethod === 'QR' ? "TIẾP TỤC ĐỂ QUÉT MÃ QR" : "XÁC NHẬN ĐẶT HÀNG NGAY"}
            </button>
          </form>
        </div>

        {/* Cột Tóm tắt đơn hàng */}
        <div className="col-md-5">
          <div className="card p-4 shadow-sm border-0 bg-white rounded-4 sticky-top" style={{ top: '20px' }}>
            <h5 className="fw-bold mb-3">Đơn hàng của bạn</h5>
            <div className="order-items mb-3" style={{ maxHeight: '350px', overflowY: 'auto' }}>
              {cart.map(item => (
                <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
                  <div className="d-flex align-items-center">
                    <img src={item.image} width="55" height="55" alt={item.name} className="rounded-3 object-fit-cover me-3 border" />
                    <div>
                      <div className="small fw-bold text-dark text-truncate" style={{maxWidth: '160px'}}>{item.name}</div>
                      <div className="text-muted" style={{ fontSize: '12px' }}>Số lượng: {item.qty}</div>
                    </div>
                  </div>
                  <span className="fw-bold text-dark">{(item.price * item.qty).toLocaleString()}đ</span>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-between fs-5 fw-bold text-danger border-top pt-3 mt-2">
              <span>Tổng cộng:</span>
              <span>{totalPrice.toLocaleString()}đ</span>
            </div>
            <p className="text-muted text-center mt-3 mb-0" style={{ fontSize: '12px' }}>
              (Giá đã bao gồm thuế phí và chưa gồm phí vận chuyển)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckOut;