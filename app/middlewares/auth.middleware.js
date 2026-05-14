import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      throw new Error("Authorization header is missing");
    }

    if (!authorization.startsWith("Bearer ")) {
      throw new Error("Invalid authorization header format");
    }

    const token = authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userRole = decoded.role;
    next();
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

export const adminOnly = (req, res, next) => {
  try {
    if (req.userRole !== "admin") {
      throw new Error("Access denied: Admins only");
    }
    next();
  } catch (error) {
    res.status(403).json({ message: error.message });
  }
};
