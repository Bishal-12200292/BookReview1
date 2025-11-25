const mongoose=require("mongoose");

const connectdb= async() => {
    try{ await mongoose.connect("mongodb://127.0.0.1:27017/userDB");
        console.log("Database Connected Successfully");
    }
    catch(err){
         console.error("Connection to database failed")
    } 
}
module.exports= connectdb;