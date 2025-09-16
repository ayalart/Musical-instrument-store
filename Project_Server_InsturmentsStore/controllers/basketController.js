const Basket = require("../models/Basket")


const creatNewBasket = async (req,res) => {
    const {product} = req.body
    console.log(req.user)
    //ולידצית שדות חובה
    if( !product){
        return res.status(400).json({message: 'productRef are reqired'})
    }
    const basket = await Basket.create({user:req.user._id, product})

    if(basket){
        return res.status(201).json({message: `New product added to the basket`})
    }
    else{
        return res.status(400).json({message: 'Invalied aditional'})
    }
}

const getAllForUser = async (req,res) =>{
    const baskets = await Basket.find({user:req.user._id}).lean()
    if(!baskets?.length){
        return res.status(400).json({message: 'there is nothing in your basket'})
    }
    res.json(baskets)

}



const deletePInBasket = async (req,res) => {
    const {product} = req.body
    //const basket = await Basket.findOne({product:product}).exec()

    const basketOfUser = await Basket.find({user:req.user._id}).lean()
    if (!basketOfUser?.length) {
        return res.status(400).json({ message: 'there is nothing in your basket!! so we cant delete anything if you have nothing inside!!!' })
    }
    
    console.log('basketOfUser:', basketOfUser); 
    const basketForDelete = basketOfUser.find((basket) => basket.product.toString() === product.toString())

    if (!basketForDelete) {
        console.log('Product not found:', product)
        console.log('Basket:', basketOfUser)
    
        return res.status(400).json({ message: ' product not found in your basket' })
    }

    console.log('basket For Delete:', basketForDelete);

    const result = await Basket.deleteOne({_id:basketForDelete._id})

    const reply = "product removed from your basket"
    res.json(reply)
}

module.exports ={
    creatNewBasket,
    getAllForUser,
    deletePInBasket


}