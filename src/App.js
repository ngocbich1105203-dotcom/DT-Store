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
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  
  // 1. KHAI BÁO STATE TÌM KIẾM TẠI ĐÂY
  const [searchTerm, setSearchTerm] = useState("");

  const ADMIN_EMAILS = ["admin_moi@gmail.com", "cua_hang_cua_minh@gmail.com"];

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));

    const savedUser = localStorage.getItem("user");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const exist = cart.find(item => item.id === product.id);
    if (exist) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
      localStorage.removeItem("user");
      setUser(null);
      window.location.href = "/";
    }
  };

  return (
    <GoogleOAuthProvider clientId="1052433859845-pjh5qb6svrn0gfa7gp1spldpbdrvouai.apps.googleusercontent.com">
      {/* 2. TRUYỀN setSearchTerm VÀO NAVBAR */}
      <Navbar 
        cartCount={cart.length} 
        user={user} 
        onLogout={handleLogout} 
        setSearchTerm={setSearchTerm} 
      />

      <div className="container py-4">
        <Routes>
          {/* 3. TRUYỀN searchTerm VÀO PRODUCTLIST ĐỂ LỌC 40 SẢN PHẨM */}
          <Route 
            path="/" 
            element={<ProductList addToCart={addToCart} searchTerm={searchTerm} />} 
          />
          
          <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/order-history" element={<OrderHistory />} />

          {/* QUẢN LÝ ĐƠN HÀNG */}
          <Route 
            path="/admin-orders" 
            element={user && user.role === "admin" ? <AdminOrder /> : <Navigate to="/" replace />} 
          />

          {/* QUẢN LÝ KHO HÀNG */}
          <Route 
            path="/admin" 
            element={user && user.role === "admin" ? <Admin /> : <Navigate to="/" replace />} 
          />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;