
import bcrypt from "bcrypt";

import {
    createUser,
    findAllUsers,
    countUsers,
    findUserByEmail,
    findUserById,
    saveRefreshToken,
    updateUser
} from "../repositories/auth.repositories.js";

import {
    generateAccessToken,
    generateRefreshToken
} from "../../../utils/token.js";

// Register User
export const registerUser = async ({
    name,
    email,
    password,
    phone,
    profile_image,
    dob,
    gender
}) => {
    name = name.trim();
    email = email.trim().toLowerCase();

    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const userId = await createUser({
        name,
        email,
        password: hashedPassword,
        phone,
        profile_image,
        dob,
        gender
    });

    return {
        id: userId,
        name,
        email,
        phone: phone || null,
        profile_image: profile_image || null,
        dob: dob || null,
        gender: gender || null,
        role: "user",
        is_verified: false
    };
};

// Login User
export const loginUser = async ({ email, password }) => {
    email = email.trim().toLowerCase();

    const user = await findUserByEmail(email);

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    const isSaved = await saveRefreshToken(
        user.id,
        refreshToken
    );

    if (!isSaved) {
        throw new Error("Unable to save refresh token");
    }

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            profile_image: user.profile_image,
            dob: user.dob,
            gender: user.gender,
            role: user.role,
            is_verified: user.is_verified,
            created_at: user.created_at,
            updated_at: user.updated_at
        },
        accessToken,
        refreshToken
    };
};

// Get User Profile
export const getUserProfile = async (userId) => {
    const user = await findUserById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};

// Get All Users
export const getAllUsers = async ({
    page,
    limit,
    search,
    role,
    gender
}) => {

    // Calculate offset
    const offset = (page - 1) * limit;

    // Get users
    const users = await findAllUsers({
        search,
        role,
        gender,
        limit,
        offset
    });

    // Get total records
    const total = await countUsers({
        search,
        role,
        gender
    });

    return {
        users,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit)
        }
    };
};

// Update User Profile
export const updateUserProfile = async (userId, data) => {
    const user = await findUserById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    if (data.name !== undefined) {
        data.name = data.name.trim();
    }

    if (data.email !== undefined) {
        data.email = data.email.trim().toLowerCase();

        const existingUser = await findUserByEmail(data.email);

        if (existingUser && existingUser.id !== userId) {
            const error = new Error("Email already registered");
            error.statusCode = 409;
            throw error;
        }
    }

    await updateUser(userId, data);

    const updatedUser = await findUserById(userId);

    return updatedUser;
};
