import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

const Navbar = ({ cart }) => {
 

  return (
    <nav className="navbar">
      <div className="logo">
        Mini<span>Shop</span>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          🛒 Cart
          
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;