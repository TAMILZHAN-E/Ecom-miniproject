import Header from "./Header";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Category from "./Pages/Category";
import Addproduct from "./Pages/Addproduct";
import { Routes, Route } from "react-router-dom";
import Footer from "./Footer";
import ProductDetails from "./ProductDetails";
import Login from "./Login";
import Cart from './Cart'
import OrderSuccess from './OrderSuccessfull'
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/:category?" element={<Shop />} />
        <Route path="/category" element={<Category />} />
        <Route path="/addproduct" element={<Addproduct />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path='/login' element={<Login/>}/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
