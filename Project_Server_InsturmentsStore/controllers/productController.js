const Product = require("../models/Product")

const creatNewProduct = async (req,res) => {
    const {name, productCode, year, status, price, icon} = req.body
    //ולידצית שדות חובה
    if(!name || !productCode || !price){
        return res.status(400).json({message: 'name & productCode & price are reqired'})
    }
    // בדיקת קוד מוצר כפול
    const duplicate = await Product.findOne({productCode:productCode}).lean()
    if(duplicate)
    {
        return res.status(409).json({message:"Duplicate Code"})
    }

    const product = await Product.create({name, productCode, year, status, price, icon})

    if(product){
        return res.status(201).json({message: `New product added: name: ${name}, code: ${productCode}`})
    }
    else{
        return res.status(400).json({message: 'Invalied product'})
    }
}

const getAllProducts = async (req,res) =>{
    const products = await Product.find().lean()
    if(!products?.length){
        return res.status(400).json({message: 'No products found'})
    }
    res.json(products)

}

const updateProduct = async (req,res) =>{
    const {name, productCode, year, status, price, icon} = req.body
    if(!productCode || !name )
    {
        return res.status(400).json({message: 'productCode & name are required'})
    }
    const product = await Product.findOne({/*productCode:productCode*/_id:_id}).exec()
    if(!product)
    {
        return res.status(400).json({message: ' product not found'})
    } 

    product.name = name
    product.productCode = productCode
    product.year = year
    product.status = status
    product.price = price
    product.icon = icon

    const updateProduct = await product.save()

    res.json("product updated")
}

const deleteProduct = async (req,res) => {
    const {productCode} = req.body
    const product = await Product.findOne({productCode:productCode}).exec()

    if(!product)
    {
        return res.status(400).json({message: ' product not found'})
    }

    const result = await product.deleteOne()

    const reply = "product removed"
    res.json(reply)
}


module.exports ={
    creatNewProduct,
    getAllProducts,
    updateProduct,
    deleteProduct,
    // getProducts

}