import { useState,useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Product(){
    const[data,setdata]=useState([])
    const[search,setsearch]=useState("");
    const navigate=useNavigate();
    const user=JSON.parse(localStorage.getItem("user"))
    useEffect(()=>{
        axios.get("http://localhost:5000/product").then(res=>setdata(res.data));
    },[]);
    const logout= () => {
    localStorage.clear();
    navigate("/login");
  };
const filtered=data.filter(item=>
    item.category.toLowerCase().includes(search.toLowerCase())
);
const addtocart = async (productid) => {
  try {
    if (!user) {
      navigate("/login");
      return;
    }

    console.log("Sending:", {
      userid: user._id,
      productid,
      quantity: 1
    });

    const res = await axios.post(
      "http://localhost:5000/cart",
      {
        userid: user._id,
        productid,
        quantity: 1
      }
    );

    console.log(res.data);
    alert("Added To Cart");
  } catch (err) {
    console.log(err);
    alert("Error adding to cart");
  }
};
    return(
        <div>
             <h1>E-Commerce Store</h1>
             {user&&<button className="logout-btn" onClick={logout}>Logout</button>}
<input placeholder="Enter Product Category"  onChange={(e)=>setsearch(e.target.value)}/>
  <div className="products">
  {filtered.map((item)=>(
<div className="card" key={item._id}>
    <img src={item.image} alt="" />
    <h2>
        {item.name}
    </h2>
    <h3>
        {item.price}
    </h3>
   
    <button onClick={()=>navigate(`/product/${item._id}`)} >View detailes</button>
    <button onClick={()=>addtocart(item._id)}>Add to cart</button>
</div>
  ))}</div>
        </div>
    )
}
export default Product;
