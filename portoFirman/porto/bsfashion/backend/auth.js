import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(403).json("No token");

  jwt.verify(token, "SECRETKEY", (err, decoded) => {
    if (err) return res.status(401).json("Invalid token");
    next();
  });
};
