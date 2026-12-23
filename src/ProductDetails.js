import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios
      .get("https://ecom-miniproject-backend.onrender.com/addproducts")
      .then((res) => {
        const selectedProduct = res.data.find((item) => item._id === id);

        setProduct(selectedProduct);
      })
      .catch((err) => console.log(err));
  }, [id]);

  if (!product) {
    return <h2>Loading Product...</h2>;
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "50px",
        padding: "50px",
        alignItems: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.Name}
        style={{
          width: "400px",
          height: "450px",
          objectFit: "cover",
          borderRadius: "20px",
        }}
      />

      <div>
        <h1>{product.Name}</h1>

        <h3>{product.description}</h3>

        <h2>₹{product.discountedprice}</h2>

        <del>₹{product.price}</del>

        <br />
        <br />

        <button
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "black",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          🛒 Buy Now
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
