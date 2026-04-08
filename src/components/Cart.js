import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {
  const updateQty = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Giỏ hàng trống</h3>
        <Link to="/" className="btn btn-primary mt-3">Quay lại mua sắm</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Giỏ hàng của bạn</h2>
        {/* Nút quay lại nhanh */}
        <Link to="/" className="btn btn-outline-primary btn-sm">← Tiếp tục mua sắm</Link>
      </div>
      
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
              <th>Xử lý</th>
            </tr>
          </thead>
          <tbody>
            {cart.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.price.toLocaleString()}đ</td>
                <td>
                  <button onClick={() => updateQty(item.id, -1)} className="btn btn-sm btn-light border">-</button>
                  <span className="mx-2">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="btn btn-sm btn-light border">+</button>
                </td>
                <td>{(item.price * item.qty).toLocaleString()}đ</td>
                <td><button onClick={() => removeItem(item.id)} className="btn btn-danger btn-sm">Xóa</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="text-end mt-3">
        <h4>Tổng cộng: <span className="text-danger">{totalPrice.toLocaleString()}đ</span></h4>
        <div className="mt-3">
          <Link to="/" className="btn btn-outline-secondary me-2">Quay lại</Link>
          <Link to="/checkout" className="btn btn-success">Tiến hành thanh toán</Link>
        </div>
      </div>
    </div>
  );
}
export default Cart;