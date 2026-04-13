import { GoogleOAuthProvider } from '@react-oauth/google';
import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/CheckOut";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminOrder from "./pages/AdminOrder";
import OrderHistory from "./pages/OrderHistory";
import Footer from "./components/Footer"; // Đã import Footer
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Cấu hình danh sách Admin bằng Email
  const ADMIN_EMAILS = ["admin_moi@gmail.com", "cua_hang_cua_minh@gmail.com"];

  useEffect(() => {
    // Khởi tạo giỏ hàng và người dùng từ bộ nhớ trình duyệt
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    // Tự động lưu giỏ hàng mỗi khi có thay đổi
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...exist, qty: exist.qty + quantity } : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: quantity }]);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
      localStorage.removeItem("user");
      setUser(null);
      window.location.href = "/";
    }
  };

  // Hàm kiểm tra quyền Admin bảo mật
  const checkAdmin = () => {
    if (!user) return false;
    return user.role === "admin" || ADMIN_EMAILS.includes(user.email);
  };

  return (
    <GoogleOAuthProvider clientId="1052433859845-pjh5qb6svrn0gfa7gp1spldpbdrvouai.apps.googleusercontent.com">
      {/* Bao bọc toàn bộ App để quản lý layout tốt hơn */}
      <div className="d-flex flex-column min-vh-100">
        
        <Navbar 
          cartCount={cart.length} 
          user={user} 
          onLogout={handleLogout} 
          setSearchTerm={setSearchTerm} 
        />

        <main className="flex-grow-1">
          <div className="container py-4">
            <Routes>
              <Route 
                path="/" 
                element={<ProductList addToCart={addToCart} searchTerm={searchTerm} />} 
              />
              <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
              
              {/* Truyền user vào Cart để bắt đăng nhập trước khi thanh toán */}
              <Route path="/cart" element={<Cart cart={cart} setCart={setCart} user={user} />} />
              
              <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
              <Route path="/login" element={<Login setUser={setUser} />} />
              <Route path="/order-history" element={<OrderHistory />} />

              {/* Bảo vệ các tuyến đường Admin */}
              <Route 
                path="/admin-orders" 
                element={checkAdmin() ? <AdminOrder /> : <Navigate to="/" replace />} 
              />

              <Route 
                path="/admin" 
                element={checkAdmin() ? <Admin /> : <Navigate to="/" replace />} 
              />
            </Routes>
          </div>
        </main>

        {/* Footer 4 cột đã được tích hợp xuống dưới cùng */}
        <Footer />
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;