var mongoose=require('mongoose');
var ordersSchema=new mongoose.Schema({
    productName:String,
    productDescription:String,
    productPrice:String,
    ProductImage:String
})
module.exports = mongoose.model("Orders", ordersSchema);