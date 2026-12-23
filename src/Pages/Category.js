import React from 'react'
import './Category.css'
import  {useNavigate} from 'react-router-dom'
const Category = () => {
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

  return (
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
  )
}

export default Category
