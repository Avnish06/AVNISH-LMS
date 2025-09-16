import mongoose from "mongoose";

export  const connectdb = async(req, res) => {

try {
      await mongoose.connect(`${process.env.MONGODB_URI}`)  
      console.log("DB Connected")
      
      
} catch (error) {
    console.log(error);
}

}