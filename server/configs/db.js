
// configs folder - use for configuration files
import mongoose from "mongoose";

const connectDB = async() => {
  try {
    mongoose.connection.on('connected', () => console.log('Database connected'))
    await mongoose.connect(`${process.env.MONGODB_URI}/quickgpt`);
    console.log("MongoDB Connected Successfully!");
  } catch(error) {
    console.log(error.message);
  }
}

export default connectDB;