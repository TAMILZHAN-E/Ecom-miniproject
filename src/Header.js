import React from "react";
import "./Header.css";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiPlus,
} from "react-icons/fi";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <>
      <div className="scroll-container">
        {/* eslint-disable-next-line jsx-a11y/no-distracting-elements */}
        <marquee>
          Free shipping. Easy Exchange Available. 200/- Advance Required For
          Confirmation
        </marquee>
      </div>
      <div className="header-container">
        <div>
          <img
            height="76px"
            src="https://cdn.cartpe.in/images/store_logo_sm/69906fd20664a.jpeg"
            alt="name"
          />
        </div>
        <div>
          <div className="menu">
            <Link to="/">HOME</Link>
            <Link to="/shop">SHOP</Link>
            <Link to="/category">CATEGORY</Link>
          </div>
        </div>
        <div className="icons">
          <span>
            <FiSearch />
          </span>
          <span>
            <FiHeart />
          </span>
          <Link to="/cart" style={{ color: "white", textDecoration: "none" }}>
            <FiShoppingCart />
          </Link>
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            <FiUser />
          </Link>
          <Link
            style={{ color: "white", textDecoration: "none" }}
            to="/addproduct"
          >
            <FiPlus />
          </Link>
        </div>
      </div>
    </>
  );
};

export default Header;
