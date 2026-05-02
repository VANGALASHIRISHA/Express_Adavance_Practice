var mongoose=require('mongoose');
var productSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:String,
    ProductImage:String
})
module.exports = mongoose.model("Product", productSchema);