import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

// const { DB_NAME, DB_HOST } = process.env;
// const URL = `${DB_HOST}/${DB_NAME}`;

/**
 * Connect to the mongo database.
 */
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/Social_app");

    console.log("DB Connected");
  } catch (error) {
    console.log(error);
  }
};

export default connectDB;
