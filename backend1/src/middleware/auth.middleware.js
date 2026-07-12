import jwt from "jsonwebtoken";
import Company from "../models/Company.js";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please login.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const company = await Company.findById(decoded.companyId).select(
      "-password",
    );

    if (!company) {
      return res.status(401).json({
        success: false,
        message: "Company not found.",
      });
    }

    req.company = company;

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token.",
    });
  }
};

export default authMiddleware;
