import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-5">
      <div className="container text-center text-md-start">
        <div className="row text-center text-md-start">
          
          {/* CỘT 1: GIỚI THIỆU */}
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 fw-bold text-primary">DT Store</h5>
            <p className="small">
              Chuyên cung cấp các sản phẩm công nghệ Apple chính hãng từ iPhone, MacBook đến phụ kiện với mức giá tốt nhất thị trường.
            </p>
            <div className="mt-4">
              <a href="#" className="text-light me-3"><i className="bi bi-facebook fs-5"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" className="text-light me-3"><i className="bi bi-youtube fs-5"></i></a>
            </div>
          </div>

          {/* CỘT 2: DANH MỤC */}
          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold">Sản phẩm</h6>
            <p><Link to="/" className="text-light text-decoration-none small">iPhone</Link></p>
            <p><Link to="/" className="text-light text-decoration-none small">MacBook</Link></p>
          </div>

          {/* CỘT 3: HỖ TRỢ KHÁCH HÀNG */}
          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold">Chính sách</h6>
            <p><a href="#" className="text-light text-decoration-none small">Bảo hành & Đổi trả</a></p>
            <p><a href="#" className="text-light text-decoration-none small">Giao hàng tận nơi</a></p>
            <p><a href="#" className="text-light text-decoration-none small">Phương thức thanh toán</a></p>
            <p><a href="#" className="text-light text-decoration-none small">Bảo mật thông tin</a></p>
          </div>

          {/* CỘT 4: LIÊN HỆ */}
          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 fw-bold">Liên hệ</h6>
            <p className="small"><i className="bi bi-house-door-fill me-2"></i> 58 Đường HTN, Phường NB, TP.HCM</p>
            <p className="small"><i className="bi bi-envelope-fill me-2"></i> support@dtstore.com</p>
            <p className="small"><i className="bi bi-telephone-fill me-2"></i> +84 987 654 321</p>
            <p className="small"><i className="bi bi-clock-fill me-2"></i> 08:00 - 21:00 (Hàng ngày)</p>
          </div>

        </div>

        <hr className="mb-4 mt-5" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="small">© 2026 Copyright: <strong>DT Store - NextTech Team</strong></p>
          </div>
          <div className="col-md-5 col-lg-4">
             {/* Icon các phương thức thanh toán */}
             <div className="text-md-end">
                <i className="bi bi-credit-card-2-front me-2 fs-4"></i>
                <i className="bi bi-qr-code-scan me-2 fs-4"></i>
                <i className="bi bi-wallet2 fs-4"></i>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;