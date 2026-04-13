import React, { useState, useEffect } from 'react';

function AdminStats() {
  const [stats, setStats] = useState({
    products: 0,
    users: 0,
    orders: 0,
    revenue: 0
  });

  useEffect(() => {
    // Lấy dữ liệu từ localStorage
    const p = JSON.parse(localStorage.getItem("admin_products") || "[]");
    const u = JSON.parse(localStorage.getItem("all_users") || "[]");
    const o = JSON.parse(localStorage.getItem("all_orders") || "[]");

    // Tính doanh thu từ các đơn hàng "Hoàn tất"
    const rev = o.filter(ord => ord.status === "Hoàn tất")
                 .reduce((sum, ord) => sum + (ord.totalAmount || 0), 0);

    setStats({
      products: p.length,
      users: u.length,
      orders: o.length,
      revenue: rev
    });
  }, []);

  return (
    <div className="row g-4 mb-4">
      <div className="col-md-3">
        <div className="card border-0 shadow-sm p-3 bg-primary text-white">
          <small className="opacity-75">Tổng sản phẩm</small>
          <h3 className="fw-bold">{stats.products}</h3>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm p-3 bg-success text-white">
          <small className="opacity-75">Thành viên</small>
          <h3 className="fw-bold">{stats.users}</h3>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm p-3 bg-warning text-dark">
          <small className="opacity-75">Đơn hàng</small>
          <h3 className="fw-bold">{stats.orders}</h3>
        </div>
      </div>
      <div className="col-md-3">
        <div className="card border-0 shadow-sm p-3 bg-danger text-white">
          <small className="opacity-75">Doanh thu (Hoàn tất)</small>
          <h3 className="fw-bold">{stats.revenue.toLocaleString()}đ</h3>
        </div>
      </div>
    </div>
  );
}

export default AdminStats;