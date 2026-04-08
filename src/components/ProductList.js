import { useState, useEffect } from "react";
import { products as initialProducts } from "../data";
import { Link } from "react-router-dom";

function ProductList({ addToCart }) {
  // 1. ÉP BUỘC CẬP NHẬT: Xóa bỏ hoàn toàn sự phụ thuộc vào dữ liệu cũ nếu số lượng không khớp
  const [allProducts, setAllProducts] = useState(() => {
    const saved = localStorage.getItem("admin_products");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Nếu dữ liệu cũ (16 món) khác số lượng file mới (40 món), bỏ qua dữ liệu cũ
      if (parsed.length !== initialProducts.length) {
        localStorage.setItem("admin_products", JSON.stringify(initialProducts));
        return initialProducts;
      }
      return parsed;
    }
    return initialProducts;
  });

  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 12; 

  const categories = ["All", "IPhone", "Macbook", "Airpods", "Apple Watch"];

  // 2. LOGIC LỌC
  const filteredData = filter === "All" 
    ? allProducts 
    : allProducts.filter(p => p.category?.toLowerCase() === filter.toLowerCase());

  // 3. LOGIC PHÂN TRANG
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredData.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredData.length / productsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-uppercase fw-bold text-center">Danh mục sản phẩm</h2>
      
      {/* BỘ LỌC */}
      <div className="d-flex justify-content-center flex-wrap gap-2 mb-5">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`btn px-4 rounded-pill shadow-sm ${filter === cat ? "btn-dark" : "btn-outline-dark bg-white"}`}
          >
            {cat === "All" ? "Tất cả" : cat}
          </button>
        ))}
      </div>

      {/* DANH SÁCH */}
      <div className="row">
        {currentProducts.map((product) => (
          <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={product.id}>
            <div className="card h-100 shadow-sm border-0">
              <div className="p-3">
                <img 
                  src={product.image} 
                  className="card-img-top" 
                  alt={product.name} 
                  style={{ height: "180px", objectFit: "contain" }}
                />
              </div>
              <div className="card-body d-flex flex-column">
                <small className="text-muted">{product.category}</small>
                <h5 className="card-title fs-6 fw-bold text-truncate">{product.name}</h5>
                <p className="card-text text-danger fw-bold">{Number(product.price).toLocaleString()}đ</p>
                <div className="mt-auto d-grid gap-2">
                  <Link to={`/product/${product.id}`} className="btn btn-outline-dark btn-sm">Chi tiết</Link>
                  <button onClick={() => addToCart(product)} className="btn btn-primary btn-sm">Thêm vào giỏ</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* PHÂN TRANG */}
      {totalPages > 1 && (
        <nav className="mt-4 mb-5">
          <ul className="pagination justify-content-center">
            {[...Array(totalPages)].map((_, i) => (
              <li key={i} className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => paginate(i + 1)}>{i + 1}</button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export default ProductList;