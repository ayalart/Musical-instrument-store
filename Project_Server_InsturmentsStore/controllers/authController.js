const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const User = require("../models/User")



const login = async(req,res) =>{

    const {userName, password} = req.body
    if(!userName || !password){
        return res.status(400).json({message: 'userName & password are reqired'})
    }
    
    const foundedUser = await User.findOne({userName:userName}).lean()
    if(!foundedUser || !foundedUser.active){
        return res.status(401).json({message: "Unathorized"})
    }

    const match = await bcrypt.compare(password,foundedUser.password)
    if(!match){
        return res.status(401).json({message: "Unathorized"})
    }

    const userInfo = {_id:foundedUser._id,name:foundedUser.name,role:
        foundedUser.role,userName:foundedUser.userName,email:foundedUser.email}

    const accessToken = jwt.sign(userInfo,process.env.ACCESS_TOKEN_SECRET)//קבלת טוקן
    res.json({accessToken:accessToken,_id:foundedUser._id,name:foundedUser.name,role:
        foundedUser.role,userName:foundedUser.userName,email:foundedUser.email})
}


const register = async (req,res) =>{
    const{userName, password, name, email,phone} = req.body
    if(!name || !userName || !password){
        return res.status(/*400*/200).json({message: "name & userName & password are reqired"})
    }

    const duplicate = await User.findOne({userName:userName}).lean()//findOne - למצוא את המופע היחיד של המשתמש
    if(duplicate){
        return res.status(/*409*/200).json({message:"Duplicate userName"})
    }

    const hashpassword = await bcrypt.hash(password,10)//הצפנת הססמא
    const userObject = {userName, password: hashpassword, name, email, phone}

    const user  = await User.create(userObject)

    if(user){//בדיקה אם נוצר משתמש
        return res.status(201).json({message: `'New user ${name} created'`})
    }
    else{
        return res.status(/*400*/200).json({message: 'Invalied user'})
    }
}


module.exports = {
    login,
    register
}