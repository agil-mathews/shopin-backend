import mongoose from "mongoose";
import 'dotenv/config';


export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDb connected..');
        
    } catch (error) {
           console.error("❌ MongoDB connection error:", error.message);
 
    }
}
