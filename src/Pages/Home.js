import React from 'react'
import './Home.css'
import { useState,useEffect } from 'react'
import axios from 'axios'
import {useNavigate } from 'react-router-dom'

const Home = () => {
   const navigate = useNavigate()
  const categories = [
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd28384d08.png",
      name: "Wallet"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bdc34209e5.png",
      name: "Women's Shoes"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bb5e1c16b3.png",
      name: "Men's Shoe"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2b9b38c03fd.png",
      name: "Premium Sunglass"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2c026c6a5ec.png",
      name: "Shorts"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2ba1e99ae2f.png",
      name: "Sweatshirt"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bce20552eb.png",
      name: "Hoodies"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd6648d04c.png",
      name: "Trousers"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6877d4091be58.jpeg",
      name: "Watches for Men"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bc8f274a9d.png",
      name: "Shirts"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2ba34a5c1cf.png",
      name: "Loafers"
    },
    {
      image: "https://cdn.cartpe.in/images/category_image_sm/6a2bd5b782368.png",
      name: "Belts"
    }
  ]

  const[viewall,setviewall]=useState(false)
  const[viewall2,setviewall2]=useState(false)
  const viewcat= viewall ? categories:categories.slice(0,8)
  const [products, setproducts] = useState([])
  const viewshop= viewall2 ? products:products.slice(0,8)
    useEffect(() => {
      axios.get('https://ecom-miniproject-backend.onrender.com/addproducts')
        .then(res => setproducts(res.data))
        .catch(err => console.log(err))
    }, [])

  return (
    <>
     <div className="category-container">
      <h1>Shop by Category</h1>
      <div className="category-grid">
        {categories.map((item, index) => (
           <div className="category-card" key={index}
             onClick={() => navigate(`/shop/${encodeURIComponent(item.name)}`)}
           style={{cursor:'pointer'}}>
              <div className="image-container">
                <img src={item.image} alt={item.name} />
              </div>
             <p>{item.name}</p>
            </div>
))}
      </div>
    </div>
  
    <center>
                <button
                    onClick={() => setviewall(!viewall)}
                    style={{
                        padding: "12px 35px",
                        margin: "30px",
                        borderRadius: "25px",
                        border: "none",
                        backgroundColor: "black",
                        color: "white",
                        fontSize: "16px",
                        cursor: "pointer",
                        paddingLeft:"50px"
                    }}
                >
                    {viewall ? "Show Less" : "View All Categories"}
                </button>
            </center>
            <div className="shop-container">
      <div className="product-grid">

        {viewshop.map((item, index) => (
          <div className="img-box" key={index}>

            <img src={item.image} alt={item.Name} />

            <h3>{item.Name}</h3>

            <del>₹{item.price}</del>

            <h4>₹{item.discountedprice}</h4>

            <button className="buy-btn">
              🛒 Buy Now
            </button>

          </div>
        ))}

      </div>

    </div>
    <center>
                <button
                    onClick={() => setviewall2(!viewall2)}
                    style={{
                        padding: "12px 35px",
                        margin: "30px",
                        borderRadius: "25px",
                        border: "none",
                        backgroundColor: "black",
                        color: "white",
                        fontSize: "16px",
                        cursor: "pointer",
                        paddingLeft:"50px"
                    }}
                >
                    {viewall2 ? "Show Less" : "View All Products"}
                </button>
            </center>
    </>
  )
}

export default Home
