import {
  registerUser,
  loginUser,
  getUserProfile,
  getAdminUsers,
} from "../services/users.service.js";

const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    const newUser = await registerUser(username, password, role);

    res
      .status(201)
      .json({ message: "User registered successfully", user: newUser });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await loginUser(username, password);

    res.status(200).json({
      message: "Login successful",
      token: result.token,
      user: result.user,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const profile = async (req, res) => {
  try {
    const user = await getUserProfile(req.userId);
    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const admin = async (req, res) => {
  try {
    const adminUsers = await getAdminUsers();
    res.status(200).json(adminUsers);
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};

export { register, login, profile, admin };
