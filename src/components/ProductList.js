import { useState, useEffect } from "react";
import { products as initialProducts } from "../data";
import { Link } from "react-router-dom";

function ProductList({ addToCart }) {
  // 1. SỬA LOGIC KHỞI TẠO: Ưu tiên lấy từ LocalStorage, nếu không có mới lấy file data
  const [allProducts, setAllProducts] = useState(() => {
    const saved = localStorage.getItem("admin_products");
    if (saved) {
      return JSON.parse(saved);
    }
    // Nếu lần đầu chạy, lưu data gốc vào Storage để Admin có cái mà quản lý
    localStorage.setItem("admin_products", JSON.stringify(initialProducts));
    return initialProducts;
  });

  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12;

  const categories = ["All", "IPhone", "Macbook"];

  // 2. TỰ ĐỘNG CẬP NHẬT KHI ADMIN THAY ĐỔI (Lắng nghe biến động Storage)
  useEffect(() => {
    const syncProducts = () => {
      const saved = localStorage.getItem("admin_products");
      if (saved) setAllProducts(JSON.parse(saved));
    };

    // Lắng nghe sự kiện thay đổi dữ liệu từ các tab/trang khác
    window.addEventListener("storage", syncProducts);
    
    // Kiểm tra lại dữ liệu mỗi khi component được hiển thị (mount)
    syncProducts();

    return () => window.removeEventListener("storage", syncProducts);
  }, []);

  // LOGIC LỌC KẾT HỢP
  const filteredData = allProducts.filter(p => {
    const matchesCategory = filter === "All" || p.category?.toLowerCase() === filter.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // LOGIC PHÂN TRANG
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredData.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredData.length / productsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter, searchTerm]);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-uppercase fw-bold text-center">Danh mục sản phẩm</h2>
      
      {/* BỘ LỌC & TÌM KIẾM */}
      <div className="row mb-5 g-3 justify-content-center">
        <div className="col-12 d-flex justify-content-center flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`btn px-4 rounded-pill shadow-sm transition-all ${filter === cat ? "btn-dark" : "btn-outline-dark bg-white"}`}
            >
              {cat === "All" ? "Tất cả" : cat}
            </button>
          ))}
        </div>
        
        <div className="col-md-6 col-lg-4 mt-3">
          <div className="input-group shadow-sm rounded-pill overflow-hidden">
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search"></i>
            </span>
            <input 
              type="text" 
              className="form-control border-start-0 ps-0" 
              placeholder="Bạn tìm gì hôm nay?..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* DANH SÁCH SẢN PHẨM */}
      <div className="row">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
              <div className="card h-100 shadow-sm border-0 product-card border-hover">
                <div className="p-3 text-center position-relative overflow-hidden" style={{ height: "200px" }}>
                  <img 
                    src={product.image} 
                    className="card-img-top h-100 w-100" 
                    alt={product.name} 
                    style={{ objectFit: "contain", transition: "0.3s" }}
                  />
                </div>
                <div className="card-body d-flex flex-column pt-0">
                  <small className="text-uppercase text-muted fw-bold" style={{ fontSize: '10px' }}>
                    {product.category || "General"}
                  </small>
                  <h5 className="card-title fs-6 fw-bold text-truncate mb-2" title={product.name}>
                    {product.name}
                  </h5>
                  <p className="card-text text-danger fw-bold mb-3">
                    {Number(product.price).toLocaleString()}đ
                  </p>
                  <div className="mt-auto d-grid gap-2">
                    <Link to={`/product/${product.id}`} className="btn btn-outline-dark btn-sm rounded-2">
                      Chi tiết
                    </Link>
                    <button 
                      onClick={() => addToCart(product)} 
                      className="btn btn-primary btn-sm rounded-2 fw-bold"
                    >
                      <i className="bi bi-cart-plus me-1"></i> Thêm vào giỏ
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <i className="bi bi-box-seam fs-1 text-muted"></i>
            <p className="text-muted fs-5 mt-3">Rất tiếc, không tìm thấy sản phẩm phù hợp.</p>
          </div>
        )}
      </div>

      {/* PHÂN TRANG */}
      {totalPages > 1 && (
        <nav className="mt-4 mb-5">
          <ul className="pagination justify-content-center shadow-sm w-fit mx-auto rounded">
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                <button className="page-link px-3" onClick={() => paginate(i + 1)}>
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export default ProductList;