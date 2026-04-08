import { useState } from "react";

const OrderHistory = () => {
  const [phone, setPhone] = useState("");
  const [results, setResults] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const allOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const filtered = allOrders.filter((o) => o.phone === phone);
    setResults(filtered);
    setHasSearched(true);
  };

  return (
    <div className="container mt-4" style={{ minHeight: "70vh" }}>
      <div className="card p-4 shadow-sm border-0 bg-light">
        <h3 className="fw-bold mb-4 text-center">TRA CỨU ĐƠN HÀNG</h3>
        <form onSubmit={handleSearch} className="d-flex gap-2 mx-auto" style={{ maxWidth: "500px" }}>
          <input 
            type="text" className="form-control" placeholder="Nhập số điện thoại của bạn..." 
            value={phone} onChange={(e) => setPhone(e.target.value)} required
          />
          <button type="submit" className="btn btn-primary px-4">Tìm</button>
        </form>
      </div>

      <div className="mt-5">
        {results.length > 0 ? (
          <div className="row g-4">
            {results.map((order) => (
              <div key={order.id} className="col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Mã: {order.id}</span>
                    <span className={`badge ${order.status === "Đã giao" ? "bg-success" : "bg-warning text-dark"}`}>
                      {order.status || "Chờ xử lý"}
                    </span>
                  </div>
                  <div className="card-body">
                    {order.items?.map((item, index) => (
                      <div key={index} className="d-flex justify-content-between small mb-1">
                        <span>{item.name} x {item.qty}</span>
                        <span>{(item.price * item.qty).toLocaleString()}đ</span>
                      </div>
                    ))}
                    <hr />
                    <div className="d-flex justify-content-between fw-bold text-danger">
                      <span>Tổng tiền:</span>
                      <span>{order.total?.toLocaleString()}đ</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          hasSearched && <p className="text-center mt-4 text-muted">Không tìm thấy đơn hàng nào khớp với số điện thoại này.</p>
        )}
      </div>
    </div>
  );
};

export default OrderHistory;