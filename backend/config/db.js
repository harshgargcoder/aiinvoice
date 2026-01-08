import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://harshzak92_db_user:invoice123456@cluster0.obzip1q.mongodb.net/InvoiceAI"
    )
    .then(() => {
      console.log("DB connected");
    });
};
