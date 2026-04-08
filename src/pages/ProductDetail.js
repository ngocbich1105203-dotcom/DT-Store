import { useParams, useNavigate } from "react-router-dom"; // Thêm useNavigate vào đây
import { products } from "../data"; 

function ProductDetail({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate(); // Khởi tạo hook để chuyển trang
  const product = products.find((p) => p.id === parseInt(id));
  
  if (!product) return <h2>Không tìm thấy sản phẩm!</h2>;

  return (
    <div className="row mt-5">
      <div className="col-md-6">
        <img src={product.image} className="img-fluid" alt={product.name} />
      </div>
      <div className="col-md-6">
        <h1>{product.name}</h1>
        <h3 className="text-danger">{product.price.toLocaleString()}đ</h3>
        <p>{product.description}</p>
        <div className="d-flex gap-2"> {/* Thêm div bọc để các nút nằm cạnh nhau */}
          <button onClick={() => addToCart(product)} className="btn btn-primary btn-lg">
            Thêm vào giỏ hàng
          </button>
          
          {/* Nút quay lại trang chủ */}
          <button onClick={() => navigate("/")} className="btn btn-outline-secondary btn-lg">
            Quay lại trang chủ
          </button>
        </div>
      </div>
    </div>
  );
}
export default ProductDetail;