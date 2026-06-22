import { useEffect,useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Checkout(){
    const navigate=useNavigate();
    const [item,setitem]=useState([]);
    const user=JSON.parse(localStorage.getItem("user"));
    if (!user) {
    return (
      <div className="container">
        <h1>Please Login First</h1>
      </div>
    );
  }
    useEffect(()=>{
        axios.get( `http://localhost:5000/cart/${user._id}`).then(res=>setitem(res.data))
    },[])
    const total=item.reduce((sum,items)=>
        sum+items.product.price*items.quantity,0
    )
    const placeOrder=async()=>{
        await axios.post( "http://localhost:5000/order",{
            userid:user._id,
            products:item,
            total
        })
         alert("Order Placed Successfully");
         navigate("/");
    }
    return(
        
<div className="container">

      <h1>Checkout</h1>
      {
        item.map((items)=>(
            <div
          className="card"
          key={items._id}
        >

          <img
            src={items.product.image}
            alt=""
            width="200"
          />

          <h2>
            {items.product.name}
          </h2>

          <h3>
            ₹ {items.product.price}
          </h3>

        </div>
        ))
      }
      <h2>
        Total : ₹ {total}
      </h2>
      <button onClick={placeOrder}>
        Place Order
      </button>
      </div>
        
    )
}
export default Checkout;