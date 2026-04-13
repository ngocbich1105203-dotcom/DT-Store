import { useState, useEffect } from "react";

const AdminOrder = ({ user }) => { 
  const [orders, setOrders] = useState([]);

  // Quy trình chuẩn 4 bước: Index 0 -> 1 -> 2 -> 3
  const statusFlow = ["Chờ xử lý", "Đã xác nhận", "Đang giao", "Hoàn tất"];

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem("all_orders")) || 
                        JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  };

  useEffect(() => {
    loadOrders();
    window.addEventListener("storage", loadOrders);
    return () => window.removeEventListener("storage", loadOrders);
  }, []);

  const handleNextStatus = (orderId, currentStatus) => {
    // Tìm vị trí hiện tại của đơn hàng trong mảng flow
    const currentIndex = statusFlow.indexOf(currentStatus || "Chờ xử lý");
    
    // Nếu chưa phải bước cuối cùng (Hoàn tất) thì mới cho phép chuyển tiếp
    if (currentIndex !== -1 && currentIndex < statusFlow.length - 1) {
      const nextStatus = statusFlow[currentIndex + 1];
      
      const updatedOrders = orders.map((o) => {
        if (o.id === orderId) return { ...o, status: nextStatus };
        return o;
      });

      setOrders([...updatedOrders]); 
      localStorage.setItem("all_orders", JSON.stringify(updatedOrders));
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    }
  };

  const getStatusBadge = (status) => {
    const s = status || "Chờ xử lý";
    switch (s) {
      case "Chờ xử lý": return "bg-secondary";
      case "Đã xác nhận": return "bg-info text-dark";
      case "Đang giao": return "bg-warning text-dark";
      case "Hoàn tất": return "bg-success";
      case "Đã hủy": return "bg-danger";
      default: return "bg-light text-dark";
    }
  };

  return (
    <div className="container mt-4 text-dark">
      {/* HEADER GIỮ NGUYÊN */}
      <div className="d-flex justify-content-between align-items-center mb-4 p-3 bg-white shadow-sm rounded border-start border-4 border-primary">
        <div>
          <h4 className="fw-bold mb-0 text-uppercase">Quản lý tiến độ đơn hàng</h4>
          <small className="text-muted">Duyệt theo quy trình từng bước</small>
        </div>
        <div className="text-end">
          <p className="mb-0 fw-bold">{user?.email || "Admin"}</p>
          <span className="badge bg-primary text-uppercase">Duyệt từng bước</span>
        </div>
      </div>

      <div className="table-responsive shadow-sm rounded border">
        <table className="table table-hover align-middle bg-white mb-0">
          <thead className="table-dark">
            <tr>
              <th className="ps-3">Mã ĐH</th>
              <th>Khách hàng</th>
              <th>Tổng tiền</th>
              <th>Trạng thái hiện tại</th>
              <th className="text-center">Hành động kế tiếp</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => {
                const currentStatus = order.status || "Chờ xử lý";
                const currentIndex = statusFlow.indexOf(currentStatus);
                const nextStatus = statusFlow[currentIndex + 1];

                return (
                  <tr key={order.id}>
                    <td className="ps-3 fw-bold text-primary">#{order.id.toString().slice(-6)}</td>
                    <td>
                      <div className="fw-bold text-dark">{order.customerName || order.customer || "Khách hàng"}</div>
                      <small className="text-muted">{order.customerPhone || order.phone}</small>
                    </td>
                    <td className="fw-bold">{order.totalAmount?.toLocaleString() || order.total?.toLocaleString()}đ</td>
                    <td>
                      <span className={`badge ${getStatusBadge(currentStatus)}`}>
                        {currentStatus}
                      </span>
                    </td>
                    <td className="text-center">
                      {/* LOGIC QUAN TRỌNG: Chỉ hiện nút nếu còn bước tiếp theo */}
                      {nextStatus && currentStatus !== "Đã hủy" ? (
                        <button 
                          className="btn btn-primary btn-sm fw-bold shadow-sm px-3"
                          style={{ minWidth: "160px" }}
                          onClick={() => handleNextStatus(order.id, currentStatus)}
                        >
                          Xác nhận: {nextStatus} →
                        </button>
                      ) : (
                        <span className={`small fw-bold ${currentStatus === "Đã hủy" ? "text-danger" : "text-success"}`}>
                          <i className={`bi ${currentStatus === "Đã hủy" ? "bi-x-circle" : "bi-check-all"} me-1`}></i>
                          {currentStatus === "Đã hủy" ? "Đơn đã hủy" : "Quy trình kết thúc"}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr><td colSpan="5" className="text-center py-5 text-muted">Chưa có đơn hàng nào trong hệ thống.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrder;