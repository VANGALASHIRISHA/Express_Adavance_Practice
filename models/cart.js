var mongoose=require('mongoose');
var cartSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:String,
    ProductImage:String
})
module.exports = mongoose.model("cartProduct",cartSchema);