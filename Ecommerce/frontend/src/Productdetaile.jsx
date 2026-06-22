import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
function Productdetaile(){
    const {id}=useParams();
    const[item,setitem]=useState({});
    useEffect(()=>{
axios.get(`http://localhost:5000/product/${id}`).then(res=>setitem(res.data));

    },[id])

    return(
        <div  className="product-details">
    <img src={item.image} alt=""  width="300"/>
    <h1>{item.name}</h1>
    <h2>{item.price}</h2>
    <p>{item.description}</p>
    <p>{item.category}</p>
        </div>
    )
}
export default Productdetaile;
    