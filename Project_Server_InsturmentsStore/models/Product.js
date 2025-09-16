const mongoose = require("mongoose")
const productSchema = new mongoose.Schema({

name:{
    type:String,
    required:true
},
productCode:{
    type:Number,
    required:true,
    unique:true,
    immutable:true
    
},
year:{
    type:Number,
    default:2023
},
status:{
    type:String,
    enam:["New","Yad2","Sold Out"],
    default:"New"
},
price:{
    type:Number,
    required:true,
},
icon:{
    type:String,
    maxLength: 7,
    default:"🎼"   
},
image:{
    type:String,
}
},{
    timestamps:true
})

module.exports = mongoose.model('Product', productSchema)