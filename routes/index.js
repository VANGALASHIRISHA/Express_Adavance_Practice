var express = require('express');
var router = express.Router();
var Product=require('../models/product');
var cartProduct=require('../models/cart');
var Wishlist=require('../models/wishlist');
var Order=require('../models/orders');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get("/products",(req,res)=>{
  Product.find({})
  .then((docs)=>res.json(docs))
  .catch((err)=>console.log(err))
})
router.post("/add",(req,res)=>{
  Product.create(req.body)
  .then(()=>res.json({"status":"Product added Successfullly"}))
  .catch((err)=>console.log(err))
})
router.delete("/delete/:pid",(req,res)=>{
  Product.deleteOne({_id:req.params.pid})
  .then(()=>res.json({"status":"product Deleted Successfully"}))
  .catch((err)=>console.log(err))
})

router.put("/update/:pid",(req,res)=>{
  Product.updateOne({_id:req.params.pid},req.body)
  .then(()=>res.json({"status":"Product Updated Successfully"}))
  .catch((err)=>console.log(err))
})
router.get("/product/:pid", (req, res) => {
  // console.log("API HIT", req.params.pid);
  Product.findOne({ _id: req.params.pid })
    .then((docs) => res.json(docs))
    .catch((err) => res.json(err));
});
//add to cart products
router.get("/carts",(req,res)=>{
  cartProduct.find({})
  .then((docs)=>res.json(docs))
  .catch((err)=>res.json(err))
})
router.post("/addtocart",(req,res)=>{
  cartProduct.create(req.body)
  .then(()=>res.json({"status":"Product is Added to cart"}))
  .catch((err)=>res.json(err))
})
router.delete("/removecart/:pid",(req,res)=>{
  cartProduct.deleteOne({_id:req.params.pid})
  .then(()=>res.json({"status":"Product Deleted Successfully"}))
  .catch((err)=>res.json(err))
})
router.put("/updatecart/:pid",(req,res)=>{
  cartProduct.updateOne({_id:req.params.pid},req.body)
  .then(()=>res.json({"status":"Product Updated Successfully"}))
  .catch((err)=>res.json(err))
})
router.get("/cart/:pid",(req,res)=>{
  cartProduct.findOne({_id:req.params.pid})
  .then((docs)=>res.json(docs))
  .catch((err)=>res.json(err))
})
//add to wishlist
router.get("/wishlist",(req,res)=>{
  Wishlist.find({})
  .then((docs)=>res.json(docs))
  .catch((err)=>res.json(err))

})
router.post("/addwishlist",(req,res)=>{
  Wishlist.create(req.body)
  .then(()=>res.json({"status":"Product Added Successfully"}))
  .catch((err)=>res.json(err))
})
router.delete("/removewishlist/:pid",(req,res)=>{
  Wishlist.deleteOne({_id:req.params.pid})
  .then(()=>res.json({"Status":"Deleted Successfully"}))
  .catch(()=>res.json(err))
})
router.put("/updatewishlistt/:pid",(req,res)=>{
  Wishlist.updateOne({_id:req.params.pid},req.body)
  .then(()=>res.json({"Status":"Updated Successfully"}))
  .catch(()=>res.json(err))
})
router.get("/wish/:pid",(req,res)=>{
  // console.log("API HIT");
  Wishlist.findOne({_id:req.params.pid})
    .then((docs)=>res.json(docs))
    .catch((err)=>res.json(err))
})
router.get("/orders",(req,res)=>{
  Order.find({})
  .then((err)=>res.json(docs))
  .catch((err)=>res.json(err))
})
router.post("/placeOrder",(req,res)=>{
  Order.create(req.body)
  .then(()=>res.json({"Status":"Product Added Successfully"}))
  .catch((err)=>res.json(err))
})
router.delete("/cancelOrder/:pid",(req,res)=>{
  Order.deleteOne({_id:req.params.pid})
  .then(()=>res.json({"Status":"Deleted the Item Successfully"}))
  .catch((err)=>res.json(err))
})
router.put("/updateOrder/:pid",(req,res)=>{
  Order.updateOne({_id:req.params.pid},req.body)
  .then(()=>res.json({"Status":"Updated Item Successfully"}))
  .catch((err)=>res.json(err))
  })
  router.get("/order/:pid",(req,res)=>{
    Order.findOne({_id:req.params.pid})
    .then((docs)=>res.json(docs))
    .catch((err)=>res.json(err))
  })


module.exports = router;
