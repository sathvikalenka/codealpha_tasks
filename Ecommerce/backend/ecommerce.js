const express=require("express");
const jwt=require("jsonwebtoken");
const bcrypt=require("bcryptjs");
const cors=require("cors");
const mongoose =require("mongoose")
require("dotenv").config();
const app=express();
app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/mydb")
const schem=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
const User=mongoose.model("register",schem);
const productschem=new mongoose.Schema({
    name:String,
    image:String,
    price:Number,
    category:String,
    description:String
});
const product=mongoose.model("product",productschem);
const cartschem=new mongoose.Schema({
    userid:String,
    productid:String,
    quantity:Number
})
const cart=mongoose.model("cart",cartschem);
const orderschem=new mongoose.Schema({
    userid:String,
    products:Array,
    total:Number
})
const Order=mongoose.model("order",orderschem);
app.post("/register",async(req,res)=>{
 try{
  const userExists=
   await User.findOne({
    email:req.body.email
   });
  if(userExists){
   return res.json({
    message:"Email Already Exists"
   });
  }
  const hashedPassword=
   await bcrypt.hash(
    req.body.password,
    10
   );
  const user=new User({
   name:req.body.name,
   email:req.body.email,
   password:hashedPassword
  });
  await user.save();
  res.json({
   message:"User Registered"
  });
 }catch(err){
  res.json({
   message:"Server Error"
  });
 }
});
app.post("/login",async(req,res)=>{
 try{
  const user=
   await User.findOne({
    email:req.body.email
   });
  if(!user){
   return res.json({
    message:"User Not Found"
   });
  }
  const isMatch=
   await bcrypt.compare(
    req.body.password,
    user.password
   );
  if(!isMatch){
   return res.json({
    message:"Wrong Password"
   });
  }
  const token=jwt.sign(
   {id:user._id},
 "sathvi123"
  );
  res.json({
   token,
   user
  });
 }catch(err){
  res.json({
   message:"Server Error"
  });
 }
});
app.get("/product",async(req,res)=>{
const data=await product.find();
res.json(data)
}
)
app.get("/product/:id",async(req,res)=>{
    const data=await product.findById(req.params.id);
    res.json(data);
})
app.post("/cart", async (req, res) => {
 try {
  const existingItem = await cart.findOne({
   userid:req.body.userid,
   productid:req.body.productid
  });
  if (existingItem) {
   existingItem.quantity += 1;
   await existingItem.save();
   return res.json({
    message: "Quantity Updated"
   });
  }
  const carts= new cart({
   userid:req.body.userid,
   productid: req.body.productid,
   quantity: 1
  });
  await carts.save();
  res.json({
   message: "Added To Cart"
  });
 } catch (err) {
  res.json({
   message: "Error"
  });
 }
});

app.put("/cart/increase/:id", async (req, res) => {
 try {
  const item = await cart.findById(
   req.params.id
  );
  item.quantity += 1;
  await item.save();
  res.json(item);
 } catch (err) {
  res.json({
   message: "Error"
  });
 }
});
app.put("/cart/decrease/:id", async (req, res) => {
 try {
  const item = await cart.findById(
   req.params.id
  );
  if (item.quantity > 1) {
   item.quantity -= 1;
   await item.save();
  }
  res.json(item);
 } catch (err) {
  res.json({
   message: "Error"
  });
 }
});
app.delete("/cart/:id", async (req, res) => {
 try {
  await cart.findByIdAndDelete(
   req.params.id
  );
  res.json({
   message: "Removed"
  });
 } catch (err) {
  res.json({
   message: "Error"
  });
 }
});
app.get("/cart/:userid", async (req, res) => {
 try {

  const cartItems = await cart.find({
   userid: req.params.userid
  });

  const products = [];

  for (let item of cartItems) {

   const productData =
    await product.findById(item.productid);

   products.push({
    _id: item._id,
    quantity: item.quantity,
    product: productData
   });
  }

  res.json(products);

 } catch (err) {
  console.log(err);
  res.status(500).json({
   message: "Server Error"
  });
 }
});
app.post("/order",async(req,res)=>{
 const neworder=new Order({
  userid:req.body.userid,
  products:req.body.products,
  total:req.body.total
 });
 await neworder.save();
 await cart.deleteMany({
   userid: req.body.userid
  });
 res.json({
  message:"Order Placed"
 });
});
app.listen(5000,()=>{
 console.log("Server Running");
});
