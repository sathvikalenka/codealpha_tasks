import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Cart(){
    const[items,setitem]=useState([]);
    const navigate=useNavigate();
    const user=JSON.parse(localStorage.getItem("user"))
    useEffect(()=>{
        if (!user) {
   navigate("/login");
   return;
  }
        axios.get(`http://localhost:5000/cart/${user._id}`).then(res=>setitem(res.data))
    },[navigate,user])
    const handledecrease=async(id)=>{
        await axios.put(`http://localhost:5000/cart/decrease/${id}`)
        await axios.get(`http://localhost:5000/cart/${user._id}`).then(res=>setitem(res.data))
        
    }
    const handleincrease=async(id)=>{
        await axios.put( `http://localhost:5000/cart/increase/${id}`)
        await axios.get(`http://localhost:5000/cart/${user._id}`).then(res=>setitem(res.data))
    }
    const removeitem=async(id)=>{
        await axios.delete(`http://localhost:5000/cart/${id}`)
        await axios.get(`http://localhost:5000/cart/${user._id}`).then(res=>setitem(res.data));

    }
    const total=items.reduce((sum,item)=>
sum+item.product.price*item.quantity,0
    )
    return(
        <div className="container">
 <h1>Shopping Cart</h1>
 {items.length === 0 && (
    <h2>Cart Empty</h2>
   )}
        
{items.map((item)=>(
   <div
     className="card"
     key={item._id}
    >
        <img src={item.product.image} alt="" width="200" />
        <h2>{item.product.name}</h2>
        <h3>{item.product.price}</h3>
        <div>
            <button onClick={()=>handledecrease(item._id)}>-</button>
            <span
       style={{
        margin: "0 15px",
        fontWeight: "bold"
       }}
      >
       {item.quantity}
      </span>
      <button onClick={()=>{handleincrease(item._id)}}>+</button>
            </div>
            <h3>subtotal:{item.product.price * item.quantity}</h3>
            <button onClick={()=>{removeitem(item._id)}}>Remove item</button>
    </div>
))

}
<h2>
    Total : ₹ {total}
   </h2>
{items.length>0&&(<button onClick={()=>navigate("/checkout")}>Proceed To Checkout</button>)}
        </div>
    )
}

export default Cart;