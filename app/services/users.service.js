import User from "../models/user.model.js";
import {
  comparePasswords,
  createToken,
  hashPassword,
} from "../utils/password.js";

const registerUser = async (username, password, role) => {
  const userExists = await User.findOne({ username });
  if (userExists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await hashPassword(password);

  const newUser = new User({
    username,
    password: hashedPassword,
    role,
  });

  await newUser.save();
  return newUser;
};

const loginUser = async (username, password) => {
  const user = await User.findOne({ username });
  if (!user) {
    throw new Error("Invalid username or password");
  }

  const matched = await comparePasswords(password, user.password);
  if (!matched) {
    throw new Error("Invalid username or password");
  }

  const token = createToken(user);
  return {
    token,
    user: {
      id: user._id,
      username: user.username,
    },
  };
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId).select("-password");
  if (!user) {
    throw new Error("User not found");
  }

  return user;
};

const getAdminUsers = async () => {
  return await User.find({ role: "admin" }).select("-password");
};

export { registerUser, loginUser, getUserProfile, getAdminUsers };
