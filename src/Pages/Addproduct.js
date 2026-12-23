import  { useState } from 'react'
import TextField from '@mui/material/TextField';
import './Addproduct.css'
import Button from '@mui/material/Button';
import axios from 'axios'
const Addproduct = () => {
    const [Product,setProduct]=useState(
        {
            Name:sessionStorage.getItem("Name") || "",
            category:sessionStorage.getItem("category") || "",
            price:sessionStorage.getItem("price") || "",
            discountedprice:sessionStorage.getItem("discountedprice") || "",
            offerpercentage:sessionStorage.getItem("offerpercentage") || "",
            image:sessionStorage.getItem("image") || "",
            description:sessionStorage.getItem("discription") || "",
            stock:sessionStorage.getItem("stock") || ""
        }
    )
    const handlechange=(e)=>{
        setProduct({...Product,[e.target.name]:e.target.value})
        sessionStorage.setItem(e.target.name,e.target.value)
        console.log(Product)
    }
    const handlesubmit=()=>{
        axios.post('https://ecom-miniproject-backend.onrender.com/addproduct',Product)
        .catch(err=>console.log(err))
    }
  return (
    <>
    <div className='textfield'>
        <TextField onChange={handlechange} name='Name' value={Product.Name} label="Product Name"/>
        <TextField onChange={handlechange} name='category' value={Product.category} label="Category"/>
        <TextField onChange={handlechange} name='price' value={Product.price} label="Price"/>
        <TextField onChange={handlechange} name='discountedprice' value={Product.discountedprice} label="DiscountedPrice"/>
    </div>
    <div className='textfield'>
         <TextField onChange={handlechange} name='offerpercentage' value={Product.offerpercentage} label="OfferPercentage"/>
        <TextField onChange={handlechange} name='image' value={Product.image} label="Image"/>
        <TextField onChange={handlechange} name='discription' value={Product.description} label="Description"/>
        <TextField onChange={handlechange} name='stock' value={Product.stock} label="Stock"/>
    </div>
    <div className='buttontextfield'>
        <Button variant='contained' onClick={handlesubmit}>Add Product</Button>
    </div>
    </>
  )
}

export default Addproduct