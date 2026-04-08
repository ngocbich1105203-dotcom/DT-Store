import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { products as initialProducts } from "../data";

function Admin() {
  const navigate = useNavigate();
  
  const [productList, setProductList] = useState(() => {
    const savedProducts = localStorage.getItem("admin_products");
    return savedProducts ? JSON.parse(savedProducts) : initialProducts;
  });

  const [registeredUsers, setRegisteredUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("products");

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (!savedUser || savedUser.role !== "admin") {
      alert("Bạn không có quyền truy cập!");
      navigate("/");
      return;
    }
    const users = JSON.parse(localStorage.getItem("all_users")) || [];
    setRegisteredUsers(users);
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("admin_products", JSON.stringify(productList));
  }, [productList]);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // Cập nhật formData có thêm trường category
  const [formData, setFormData] = useState({ 
    name: "", 
    price: "", 
    image: "", 
    category: "Laptop" 
  });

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
      setFormData({ name: "", price: "", image: "", category: "Laptop" });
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

  return (
    <div className="container mt-4 pb-5">
      <h2 className="fw-bold text-center mb-4 text-uppercase">Hệ thống quản trị</h2>

      <div className="d-flex justify-content-center mb-4">
        <div className="btn-group shadow-sm">
          <button className={`btn px-4 ${activeTab === "products" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("products")}>📦 Sản phẩm</button>
          <button className={`btn px-4 ${activeTab === "users" ? "btn-dark" : "btn-outline-dark"}`} onClick={() => setActiveTab("users")}>👥 Thành viên</button>
        </div>
      </div>

      {activeTab === "products" && (
        <div className="animate__animated animate__fadeIn">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Danh sách kho hàng ({productList.length})</h4>
            <button className="btn btn-success shadow-sm" onClick={() => openForm()}>+ Thêm sản phẩm</button>
          </div>

          {showForm && (
            <div className="card p-4 mb-5 shadow-sm bg-light border-0">
              <h4 className="mb-3 text-primary">{editingProduct ? "Cập nhật sản phẩm" : "Thêm mới sản phẩm"}</h4>
              <form onSubmit={handleSave} className="row g-3">
                <div className="col-md-4">
                  <label className="form-label fw-bold">Tên sản phẩm</label>
                  <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold">Giá bán (đ)</label>
                  <input type="number" className="form-control" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required />
                </div>
                <div className="col-md-4">
                  <label className="form-label fw-bold">Phân loại</label>
                  <select className="form-select" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}>
                    <option value="Iphone">IPhone</option>
                    <option value="Macbook">MacBook</option>
                    <option value="Airpods">Airpods</option>
                    <option value="Apple Watch">Apple Watch</option>
                  </select>
                </div>
                <div className="col-md-12">
                  <label className="form-label fw-bold">Link hình ảnh</label>
                  <input type="text" className="form-control" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required />
                </div>
                <div className="col-md-12 mt-4">
                  <button type="submit" className="btn btn-primary me-2 px-4">Lưu dữ liệu</button>
                  <button type="button" className="btn btn-secondary px-4" onClick={() => setShowForm(false)}>Hủy</button>
                </div>
              </form>
            </div>
          )}

          <div className="card shadow-sm border-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0 text-center">
                <thead className="table-dark">
                  <tr>
                    <th>Ảnh</th>
                    <th>Tên sản phẩm</th>
                    <th>Loại</th>
                    <th>Giá</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {productList.map(p => (
                    <tr key={p.id}>
                      <td><img src={p.image} width="50" height="50" style={{objectFit: 'cover'}} alt="" className="rounded border" /></td>
                      <td className="fw-bold">{p.name}</td>
                      <td><span className="badge bg-secondary">{p.category || "Chưa rõ"}</span></td>
                      <td className="text-danger fw-bold">{Number(p.price).toLocaleString()}đ</td>
                      <td>
                        <button className="btn btn-warning btn-sm me-2" onClick={() => openForm(p)}>Sửa</button>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p.id)}>Xóa</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="animate__animated animate__fadeIn">
          <h4 className="mb-3">Thành viên hệ thống ({registeredUsers.length})</h4>
          <div className="card shadow-sm border-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-dark">
                  <tr>
                    <th className="ps-3">Ảnh</th>
                    <th>Tên</th>
                    <th>Email</th>
                    <th>Vai trò</th>
                    <th className="text-center">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {registeredUsers.map((u, i) => (
                    <tr key={i}>
                      <td className="ps-3"><img src={u.picture || "https://cdn-icons-png.flaticon.com/512/149/149071.png"} width="40" height="40" className="rounded-circle border" alt="" /></td>
                      <td className="fw-bold">{u.name}</td>
                      <td className="text-muted">{u.email}</td>
                      <td><span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{u.role.toUpperCase()}</span></td>
                      <td className="text-center"><span className="text-success small"><i className="bi bi-circle-fill me-1"></i> Hoạt động</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;