import mongoose from "mongoose";
export  const connectDB =async()=>{
    try {
         await mongoose.connect(process.env.MONGO_URI as string);
        console.log("MONGODB CONNECTED");
    }
    catch(error){
        console.error("MONGODB connection failed",error);
        process.exit(1);
    }
};