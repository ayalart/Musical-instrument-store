const mongoose = require('mongoose')
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    userName:{
        type:String,
        required:true,
        unique:true,
        lowercase: true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type: String,
        enam:["User","Admin"],
        default: "User"
    }, 
    active:{
        type: Boolean,
        default:true
    },
    email:{
        type: String,
        lowercase:true,
        trim:true
    },
    phone:{
        type:String
    }

},{
    timestamps:true
})

module.exports = mongoose.model('User', userSchema)