import bcrypt from "bcrypt";
import { createUser, findAllUsers, findUserByEmail, findUserById, saveRefreshToken } from "../repositories/auth.repositories.js";
import { generateAccessToken, generateRefreshToken } from "../../../utils/token.js";



export const registerUser = async ({ name, email, password }) => {

    // Normalize data
    name = name.trim();
    email = email.trim().toLowerCase();

    // Check existing email
    const existingUser = await findUserByEmail(email);

    if (existingUser) {
        const error = new Error("Email already registered");
        error.statusCode = 409;
        throw error;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const userId = await createUser({
        name,
        email,
        password: hashedPassword
    });

    return {
        id: userId,
        name,
        email
    };
};





export const loginUser = async ({ email, password }) => {

    // 1. Normalize email
    email = email.trim().toLowerCase();

    // 2. Find user
    const user = await findUserByEmail(email);

    if (!user) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // 3. Compare password
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordValid) {
        const error = new Error("Invalid email or password");
        error.statusCode = 401;
        throw error;
    }

    // 4. Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // 6. Save refresh token hash in database
    const isSaved = await saveRefreshToken(
        user.id,
        refreshToken
    );

    if (!isSaved) {
        throw new Error("Unable to save refresh token");
    }

    // 7. Return user and tokens
    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        },
        accessToken,
        refreshToken
    };
};



export const getUserProfile = async (userId) => {
    const user = await findUserById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return user;
};



// Get all users
export const getAllUsers = async () => {
    const users = await findAllUsers();

    return users;
};