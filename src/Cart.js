
import React, { useState, useEffect } from "react";
import './Cart.css'
import { useNavigate } from "react-router-dom";

const Cart = () => {

  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const buyNow = (item) => {
    localStorage.setItem("orderedProduct", JSON.stringify(item));
    navigate("/ordersuccess");
  };

  return (
    <div className="cart-container">

      

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (

        cart.map((item, index) => (

          <div className="cart-item" key={index}>

            <img src={item.image} alt={item.Name} />

            <div>
              <h3>{item.Name}</h3>
              <del>₹{item.price}</del>
              <h4>₹{item.discountedprice}</h4>
            </div>

            <button
              className="buy-btn"
              onClick={() => buyNow(item)}
            >
              🛒 Buy Now
            </button>

          </div>

        ))

      )}

    </div>
  );
};

export default Cart;
