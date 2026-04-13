import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data"; // Hoặc lấy từ allProducts nếu dùng localStorage

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  // Tìm sản phẩm dựa trên ID từ URL
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div className="container mt-5">Sản phẩm không tồn tại!</div>;
  }

  const handleIncrease = () => setQuantity(prev => prev + 1);
  const handleDecrease = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  return (
    <div className="container mt-5">
      <div className="row bg-white p-4 shadow-sm rounded">
        <div className="col-md-6 text-center">
          <img 
            src={product.image} 
            alt={product.name} 
            className="img-fluid" 
            style={{ maxHeight: "400px", objectFit: "contain" }}
          />
        </div>
        <div className="col-md-6">
          <small className="text-primary fw-bold text-uppercase">{product.category}</small>
          <h2 className="fw-bold mb-3">{product.name}</h2>
          <h3 className="text-danger fw-bold mb-4">
            {Number(product.price).toLocaleString()}đ
          </h3>
          <p className="text-muted mb-4">{product.description}</p>

          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="fw-bold">Số lượng:</span>
            <div className="input-group" style={{ width: "130px" }}>
              <button className="btn btn-outline-secondary" onClick={handleDecrease}>-</button>
              <input 
                type="text" 
                className="form-control text-center bg-white" 
                value={quantity} 
                readOnly 
              />
              <button className="btn btn-outline-secondary" onClick={handleIncrease}>+</button>
            </div>
          </div>

          <div className="d-grid gap-2 d-md-flex">
            <button 
              className="btn btn-primary btn-lg px-5"
              onClick={() => {
                addToCart(product, quantity);
                alert(`Đã thêm ${quantity} ${product.name} vào giỏ hàng!`);
              }}
            >
              Thêm vào giỏ hàng
            </button>
            <button 
              className="btn btn-outline-dark btn-lg"
              onClick={() => navigate(-1)}
            >
              Quay lại
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;