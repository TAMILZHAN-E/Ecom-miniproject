
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./Shop.css";

const Shop = () => {
  const [products, setproducts] = useState([]);

  const { category } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("https://ecom-miniproject-backend.onrender.com/addproducts")
      .then((res) => setproducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts = category
    ? products.filter(
        (item) => item.category?.toLowerCase() === category.toLowerCase()
      )
    : products;

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(item);

    localStorage.setItem("cart", JSON.stringify(cart));

    navigate("/cart");
  };

  return (
    <div className="shop-container">

      <h4 style={{
        fontFamily: "Arial, sans-serif",
        fontSize: "22px",
        fontWeight: "bold",
        color: "#333",
        textAlign: "center",
        letterSpacing: "1px",
        marginBottom: "25px"
      }}>
        {category
          ? `Products in ${category} category`
          : "All Products in our Store"}
      </h4>

      <div className="product-grid">

        {filteredProducts.map((item, index) => (
          <div className="img-box" key={index}>

            <img src={item.image} alt={item.Name} />

            <h3>{item.Name}</h3>

            <del>₹{item.price}</del>

            <h4>₹{item.discountedprice}</h4>

            <div className="shop-buttons">

              <button
                className="buy-btn"
                onClick={() => navigate(`/product/${item._id}`)}
              >
                🛒 Buy Now
              </button>

              <button
                className="buy-btn"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

            </div>

          </div>
        ))}

        {filteredProducts.length === 0 && <h3>No Products Found</h3>}

      </div>
    </div>
  );
};

export default Shop;
