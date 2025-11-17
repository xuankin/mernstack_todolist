import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
    console.log("Ket noi co so du lieu thanh cong");
  } catch (error) {
    console.log("Loi ket noi co so du lieu");
    process.exit(1);
  }
};
