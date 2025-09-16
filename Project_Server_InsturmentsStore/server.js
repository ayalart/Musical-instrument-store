//הטמעת חבילות
require("dotenv").config()
const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")

//הטמעה של קבצים
const corsOptions = require("./config/corsOptions")
const connectDB = require("./config/dbConn")

//משתני מערכת
const PORT = process.env.PORT || 7002
const app = express()
connectDB()

//middlewares
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.static("public"))
app.use("/api/products", require("./routes/product"))
app.use("/api/auth", require("./routes/auth"))
app.use("/api/baskets", require("./routes/basket"))



app.get("/", (req,res)=>{
    res.send("this is the home page")
})


//העמדת שרת
mongoose.connection.once('open', () => {
    console.log("Connected to MongoDB")
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
})

mongoose.connection.on('error', err => {
    console.log(err)
    })

console.log(process.env.NODE_ENV);






