import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from "./Home.jsx";
import Loginprod from "./Loginprod.jsx";
import Registerprod from "./Registerprod.jsx";
import Product from "./Product.jsx";
import Productdetaile from "./Productdetaile.jsx";
import Cart from "./Cart.jsx";
import Checkout from "./Checkout.jsx";
function Ecommerce(){
return(
  <div>
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Home/>}/>
          <Route path="/product" element={<Product/>}/>
          <Route path="/product/:id" element={<Productdetaile/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/login" element={<Loginprod/>}/>
        <Route path="/register" element={<Registerprod/>}/>
    </Routes>
    </BrowserRouter>
    </div>  
)
}
export default Ecommerce;