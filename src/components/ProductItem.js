import { Link } from "react-router-dom";

function ProductItem({ product, addToCart }) {
  return (
    <div className="card h-100 text-center p-2">

      {/* CLICK VÀO ẢNH */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.img}
          className="card-img-top"
          style={{ height: "180px", objectFit: "cover" }}
        />
      </Link>

      <div className="card-body">
        <h6 style={{ minHeight: "40px" }}>
          {product.name}
        </h6>

        <p>{"⭐".repeat(product.rating)}</p>

        <p style={{ color: "#003366", fontWeight: "bold" }}>
          {product.price.toLocaleString()} VNĐ
        </p>

        <button
          className="btn btn-primary w-100"
          onClick={() => addToCart(product)}
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}

export default ProductItem;