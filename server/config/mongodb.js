import mongoose from "mongoose";

const connectDB=async()=>{
    mongoose.connection.on('connected',()=>{
        console.log("Mongodb connected ")
    })
    await mongoose.connect(`${process.env.mongodb_url}`)
}

export default connectDB