// export const users = [];
import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minlength: [2, "Name must be at least 3 characters"],
      maxlength: [30, "Name must be at most 30 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
    },
    age: {
      type: Number,
      min: [18, " Age must be at least 18"],
      max: [60, " Age must be at most 60"],
    },
  },
  { collection: "users", strict: false, timestamps: true },
);

export const userModel =
  mongoose.models.User || mongoose.model("User", userSchema);
