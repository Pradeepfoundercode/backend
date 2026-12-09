import {
    getAllUsers,
    getUserProfile,
    loginUser,
    registerUser,
    updateUserProfile} from "../services/auth.services.js";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000
};

// Register
export const register = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            profile_image,
            dob,
            gender
        } = req.body;

        const user = await registerUser({
            name,
            email,
            password,
            phone,
            profile_image,
            dob,
            gender
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            data: user
        });

    } catch (error) {
        console.error("Register Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

// Login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await loginUser({
            email,
            password
        });

        res.cookie(
            "refreshToken",
            result.refreshToken,
            cookieOptions
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: result.user,
                accessToken: result.accessToken
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

// Get Profile
export const getProfile = async (req, res) => {
    try {
        const user = await getUserProfile(req.user.id);

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: user
        });

    } catch (error) {
        console.error("Get Profile Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};

// Get All Users
export const getUsers = async (req, res) => {
    try {
        const users = await getAllUsers();

        return res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            totalUsers: users.length,
            data: users
        });

    } catch (error) {
        console.error("Get Users Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Update Profile
export const updateProfile = async (req, res) => {
    try {
        const user = await updateUserProfile(
            req.user.id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: user
        });

    } catch (error) {
        console.error("Update Profile Error:", error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : "Internal server error"
        });
    }
};