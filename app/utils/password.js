import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const createToken = (user) => {
  const payload = {
    id: user._id,
    role: user.role,
  };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
  return token;
};

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  return hashedPassword;
};

export const comparePasswords = async (inputPassword, password) => {
  return await bcrypt.compare(inputPassword, password);
};
