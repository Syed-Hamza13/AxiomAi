
import bcrypt from "bcryptjs";
import Company from "../models/Company.js";
import generateToken from "../utils/generateToken.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000, // 1 Day
};

export const signup = async (req, res) => {

    try {

        const {
            fullName,
            email,
            password,
            confirmPassword
        } = req.body;

        // Check Empty Fields
        if (!fullName || !email || !password || !confirmPassword) {

            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });

        }

        // Password Match
        if (password !== confirmPassword) {

            return res.status(400).json({
                success: false,
                message: "Passwords do not match."
            });

        }

        // Email Exists
        const existingCompany = await Company.findOne({ email });

        if (existingCompany) {

            return res.status(409).json({
                success: false,
                message: "Email already registered."
            });

        }

        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save Company
        const company = await Company.create({

            fullName,

            email,

            password: hashedPassword

        });

        return res.status(201).json({

            success: true,

            message: "Account created successfully.",

            company: {

                id: company._id,

                fullName: company.fullName,

                email: company.email

            }

        });

    } catch (error) {

        console.error("Signup Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export const login = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Email and Password are required."

            });

        }

        const company = await Company.findOne({

            email

        });

        if (!company) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email or Password."

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            company.password

        );

        if (!isMatch) {

            return res.status(401).json({

                success: false,

                message: "Invalid Email or Password."

            });

        }

        const token = generateToken(company._id);

        res.cookie("token", token, cookieOptions);

        return res.status(200).json({

            success: true,

            message: "Login Successful.",

            company: {

                id: company._id,

                fullName: company.fullName,

                email: company.email

            }

        });

    } catch (error) {

        console.error("Login Error:", error);

        return res.status(500).json({

            success: false,

            message: "Internal Server Error"

        });

    }

};

export const getCurrentCompany = async (req, res) => {

    return res.status(200).json({

        success: true,

        company: req.company

    });

};

export const logout = (req, res) => {

    res.clearCookie("token", cookieOptions);

    return res.status(200).json({
        success: true,
        message: "Logout Successful."
    });

};