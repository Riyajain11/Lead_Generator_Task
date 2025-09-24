import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
       match: [/^\S+@\S+\.\S+$/, 'Please fill a valid email address'],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
      match: [/^\+?[1-9]\d{1,14}$/, 'Please fill a valid phone number'],
    },
  },
  { timestamps: true }
);
   
export default mongoose.model("Lead", leadSchema);