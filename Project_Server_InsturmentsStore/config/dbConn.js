const mongoose = require("mongoose")

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URI)
    } catch (err) {
        console.error("____error connection to DB____\n" + err)
    }
}

module.exports = connectDB