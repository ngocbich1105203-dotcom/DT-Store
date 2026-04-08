import { useState, useEffect } from "react";

const AdminOrder = () => {
  const [orders, setOrders] = useState([]);

  // Lấy danh sách đơn hàng từ localStorage khi vào trang
  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  // Hàm cập nhật trạng thái đơn hàng
  const updateStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((o) => {
      if (o.id === orderId) {
        return { ...o, status: newStatus };
      }
      return o;
    });

    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    alert("Cập nhật trạng thái thành công!");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 fw-bold text-uppercase">Quản lý đơn hàng</h2>
      <div className="table-responsive shadow-sm rounded">
        <table className="table table-hover align-middle bg-white">
          <thead className="table-dark">
            <tr>
              <th>Mã ĐH</th>
              <th>Khách hàng</th>
              <th>Tổng tiền</th>
              <th>Thanh toán</th>
              <th>Trạng thái</th>
              <th>Ngày đặt</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order.id}>
                  <td className="fw-bold text-primary">{order.id}</td>
                  <td>
                    <div className="fw-bold">{order.customer}</div>
                    <small className="text-muted">{order.phone}</small>
                  </td>
                  <td className="text-danger fw-bold">{order.total?.toLocaleString()}đ</td>
                  <td>
                    <span className={`badge ${order.payment === "QR" ? "bg-info" : "bg-warning"} text-dark`}>
                      {order.payment === "QR" ? "Chuyển khoản QR" : "Tiền mặt (COD)"}
                    </span>
                  </td>
                  <td>
                    <select 
                      className="form-select form-select-sm w-auto" 
                      value={order.status || "Chờ xử lý"} 
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                    >
                      <option value="Chờ xử lý">Chờ xử lý</option>
                      <option value="Đang giao">Đang giao</option>
                      <option value="Đã giao">Đã giao</option>
                      <option value="Đã hủy">Đã hủy</option>
                    </select>
                  </td>
                  <td><small>{order.date}</small></td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center py-5 text-muted">Chưa có đơn hàng nào được đặt.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// CỰC KỲ QUAN TRỌNG: Phải có dòng này để App.js tìm thấy AdminOrder
export default AdminOrder;