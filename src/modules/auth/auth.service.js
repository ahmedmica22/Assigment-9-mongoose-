import { userModel } from "../../DB/Model/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const signup = async (inputs) => {
  const userExist = await userModel.findOne({ email: inputs.email });

  if (userExist) {
    throw new Error("Email already registered");
  }

  const hashing = await bcrypt.genSalt(10);
  inputs.password = await bcrypt.hash(inputs.password, hashing);
  const user = await userModel.create(inputs);
  return user;
};

export const login = async (inputs) => {
  const { email, password } = inputs;
  const user = await userModel.findOne({ email });
  if (!user) {
    throw new Error("Invalid email");
  }
  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Invalid email or password");
  }

  const userResponse =user.toObject();
  delete userResponse.password;

  const token = jwt.sign(
    { userId: user._id, email: user.email },
    process.env.SECRET_KEY,
    { expiresIn: "1h" },
  );
  return { user : userResponse, token };
};




