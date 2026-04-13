import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { products as initialProducts } from "../data";

function Admin() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("products");

  // 1. QUẢN LÝ SẢN PHẨM
  const [productList, setProductList] = useState(() => {
    const savedProducts = localStorage.getItem("admin_products");
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  // 2. QUẢN LÝ DANH MỤC
  const [categories, setCategories] = useState(() => {
    const savedCats = localStorage.getItem("admin_categories");
    return savedCats ? JSON.parse(savedCats) : ["Iphone", "Macbook", "Phụ kiện"];
  });
  const [newCat, setNewCat] = useState("");

  // 3. QUẢN LÝ THÀNH VIÊN & ĐƠN HÀNG
  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [allOrders, setAllOrders] = useState([]);

  // --- LOGIC LỌC ADMIN (MỚI) ---
  // Lấy danh sách khách hàng bằng cách loại bỏ những người có role là admin
  const customersOnly = registeredUsers.filter(user => user.role !== "admin");

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser || savedUser.role !== "admin") {
      alert("Bạn không có quyền truy cập!");
      navigate("/");
      return;
    }

    const users = JSON.parse(localStorage.getItem("all_users")) || [];
    const orders = JSON.parse(localStorage.getItem("all_orders")) || [];
    setRegisteredUsers(users);
    setAllOrders(orders);
  }, [navigate, activeTab]);

  useEffect(() => {
    localStorage.setItem("admin_products", JSON.stringify(productList));
    localStorage.setItem("admin_categories", JSON.stringify(categories));
  }, [productList, categories]);

  // LOGIC SẢN PHẨM
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({ name: "", price: "", image: "", category: "Iphone" });

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
      setProductList(productList.filter(p => p.id !== id));
    }
  };

  const openForm = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({ ...product });
    } else {
      setEditingProduct(null);
      setFormData({ name: "", price: "", image: "", category: categories[0] || "" });
    }
    setShowForm(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingProduct) {
      setProductList(productList.map(p => p.id === editingProduct.id ? { ...p, ...formData, price: Number(formData.price) } : p));
    } else {
      const newProduct = { id: Date.now(), ...formData, price: Number(formData.price) };
      setProductList([newProduct, ...productList]);
    }
    setShowForm(false);
  };

  const addCategory = () => {
    if (newCat.trim() && !categories.includes(newCat.trim())) {
      setCategories([...categories, newCat.trim()]);
      setNewCat("");
    }
  };

  const deleteCategory = (name) => {
    if(window.confirm(`Xóa danh mục ${name}?`)) {
        setCategories(categories.filter(c => c !== name));
    }
  };

  const totalRevenue = allOrders
    .filter(o => o.status === "Hoàn tất")
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const updateOrderStatus = (orderId, newStatus) => {
    const updated = allOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setAllOrders(updated);
    localStorage.setItem("all_orders", JSON.stringify(updated));
  };

  return (
    <div className="container mt-4 pb-5">
      <h2 className="fw-bold text-center mb-4 text-uppercase text-primary">Hệ thống quản trị DT STORE</h2>

      {/* PHẦN THỐNG KÊ TỔNG QUAN */}
      <div className="row g-3 mb-4 text-center">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-primary text-white p-3">
            <div className="small opacity-75">Sản phẩm</div>
            <h3 className="fw-bold m-0">{productList.length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-success text-white p-3">
            <div className="small opacity-75">Khách hàng</div>
            {/* Hiển thị số lượng đã trừ Admin */}
            <h3 className="fw-bold m-0">{customersOnly.length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-warning text-dark p-3">
            <div className="small opacity-75">Đơn hàng</div>
            <h3 className="fw-bold m-0">{allOrders.length}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm bg-danger text-white p-3">
            <div className="small opacity-75">Doanh thu (Xong)</div>
            <h3 className="fw-bold m-0">{totalRevenue.toLocaleString()}đ</h3>
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-center mb-4">
        <div className="btn-group shadow-sm">
          <button className={`btn px-4 ${activeTab === "products" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("products")}>📦 Sản phẩm</button>
          <button className={`btn px-4 ${activeTab === "categories" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("categories")}>📁 Danh mục</button>
          <button className={`btn px-4 ${activeTab === "orders" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("orders")}>📜 Đơn hàng</button>
          <button className={`btn px-4 ${activeTab === "users" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("users")}>👥 Khách hàng</button>
        </div>
      </div>

      {/* TAB 1: SẢN PHẨM */}
      {activeTab === "products" && (
        <div className="animate__animated animate__fadeIn">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Kho hàng ({productList.length})</h4>
            <button className="btn btn-success" onClick={() => openForm()}>+ Thêm sản phẩm</button>
          </div>
          {showForm && (
             <div className="card p-4 mb-4 shadow-sm border-0 bg-light">
                <form onSubmit={handleSave} className="row g-3">
                    <div className="col-md-4">
                        <label className="form-label fw-bold">Tên sản phẩm</label>
                        <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-bold">Giá bán</label>
                        <input type="number" className="form-control" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label fw-bold">Loại</label>
                        <select className="form-select" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                            {categories.map((cat, i) => (
                                <option key={i} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                        <button type="submit" className="btn btn-primary w-100">Lưu</button>
                    </div>
                    <div className="col-12">
                        <label className="form-label fw-bold">Link ảnh</label>
                        <input type="text" className="form-control" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required />
                    </div>
                </form>
             </div>
          )}
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-hover align-middle mb-0 bg-white">
              <thead className="table-dark">
                <tr><th>Ảnh</th><th>Tên</th><th>Loại</th><th>Giá</th><th>Thao tác</th></tr>
              </thead>
              <tbody>
                {productList.map(p => (
                  <tr key={p.id}>
                    <td><img src={p.image} width="45" height="45" className="rounded border" alt=""/></td>
                    <td className="fw-bold">{p.name}</td>
                    <td><span className="badge bg-info">{p.category}</span></td>
                    <td className="text-danger fw-bold">{Number(p.price).toLocaleString()}đ</td>
                    <td>
                      <button className="btn btn-sm btn-outline-warning me-1" onClick={() => openForm(p)}>Sửa</button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>Xóa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: DANH MỤC */}
      {activeTab === "categories" && (
        <div className="animate__animated animate__fadeIn">
          <h4 className="mb-3">Quản lý danh mục</h4>
          <div className="input-group mb-4 shadow-sm w-50">
            <input type="text" className="form-control" placeholder="Tên danh mục mới..." value={newCat} onChange={(e) => setNewCat(e.target.value)} />
            <button className="btn btn-dark" onClick={addCategory}>Thêm</button>
          </div>
          <div className="row">
            {categories.map((cat, i) => (
              <div key={i} className="col-md-3 mb-2">
                <div className="p-3 bg-white border rounded d-flex justify-content-between align-items-center shadow-sm">
                  <span className="fw-bold">{cat}</span>
                  <button className="btn btn-sm text-danger" onClick={() => deleteCategory(cat)}>×</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ĐƠN HÀNG */}
      {activeTab === "orders" && (
        <div className="animate__animated animate__fadeIn">
          <h4>Danh sách đơn hàng</h4>
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-hover bg-white align-middle">
              <thead className="table-secondary">
                <tr><th>Mã đơn</th><th>Khách hàng</th><th>Tổng tiền</th><th>Thanh toán</th><th>Trạng thái</th><th>Thao tác</th></tr>
              </thead>
              <tbody>
                {allOrders.map(order => (
                  <tr key={order.id}>
                    <td className="fw-bold text-primary">{order.id}</td>
                    <td>
                      <div className="small fw-bold">{order.customerName || "Khách lạ"}</div>
                      <div className="text-muted small">{order.customerPhone}</div>
                    </td>
                    <td className="fw-bold">{order.totalAmount?.toLocaleString()}đ</td>
                    <td><span className={`badge ${order.payment === 'QR' ? 'bg-success' : 'bg-warning'}`}>{order.payment}</span></td>
                    <td>
                        <select className="form-select form-select-sm" value={order.status} onChange={(e) => updateOrderStatus(order.id, e.target.value)}>
                            <option value="Chờ xử lý">Chờ xử lý</option>
                            <option value="Đã xác nhận">Đã xác nhận</option>
                            <option value="Đang giao">Đang giao</option>
                            <option value="Hoàn tất">Hoàn tất</option>
                            <option value="Đã hủy">Đã hủy</option>
                        </select>
                    </td>
                    <td><button className="btn btn-sm btn-light border" onClick={() => alert(JSON.stringify(order.items, null, 2))}>Chi tiết</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: THÀNH VIÊN (ĐÃ LỌC ADMIN) */}
      {activeTab === "users" && (
        <div className="animate__animated animate__fadeIn">
          <h4>Danh sách khách hàng ({customersOnly.length})</h4>
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-hover bg-white align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="ps-3">Ảnh</th>
                  <th>Tên khách hàng</th>
                  <th>Email</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {customersOnly.map((u, i) => (
                  <tr key={i}>
                    <td className="ps-3"><img src={u.picture || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} width="35" className="rounded-circle" alt=""/></td>
                    <td className="fw-bold">{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className="text-success small">● Đang hoạt động</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;