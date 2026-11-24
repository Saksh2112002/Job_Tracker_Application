const mongoose = require("mongoose");

const connectDB = async ()=>{
 try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Mongodb connected");
 }catch{
    console.log("Database connection failed");
    console.log("error message")
 }
};

module.exports=connectDB;