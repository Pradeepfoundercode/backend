
import pool from "../../../config/db.js";

const TABLE = "users";

// Create user
export const createUser = async ({
    name,
    email,
    password,
    phone,
    profile_image,
    dob,
    gender
}) => {
    const [result] = await pool.execute(
        `INSERT INTO ${TABLE}
        (name, email, password, phone, profile_image, dob, gender)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            name,
            email,
            password,
            phone || null,
            profile_image || null,
            dob || null,
            gender || null
        ]
    );

    return result.insertId;
};

// Find user by email
export const findUserByEmail = async (email) => {
    const [rows] = await pool.execute(
        `SELECT
            id, name, email, password, phone,
            profile_image, dob, gender, role,
            is_verified, created_at, updated_at
         FROM ${TABLE}
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] || null;
};

// Find user by ID
export const findUserById = async (userId) => {
    const [rows] = await pool.execute(
        `SELECT
            id, name, email, phone, profile_image,
            dob, gender, role, is_verified,
            created_at, updated_at
         FROM ${TABLE}
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0] || null;
};

// Find refresh token
export const findRefreshToken = async (userId) => {
    const [rows] = await pool.execute(
        `SELECT refresh_token
         FROM ${TABLE}
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0]?.refresh_token || null;
};

// Save refresh token
export const saveRefreshToken = async (userId, refreshToken) => {
    const [result] = await pool.execute(
        `UPDATE ${TABLE}
         SET refresh_token = ?
         WHERE id = ?`,
        [refreshToken, userId]
    );

    return result.affectedRows > 0;
};

// Get All Users
export const findAllUsers = async ({
    search,
    role,
    gender,
    limit,
    offset
}) => {
    let query = `
        SELECT
            id, name, email, phone, profile_image,
            dob, gender, role, is_verified,
            created_at, updated_at
        FROM ${TABLE}
        WHERE 1 = 1
    `;

    const values = [];

    // Search by name
    if (search) {
        query += ` AND name LIKE ?`;
        values.push(`%${search}%`);
    }

    // Filter by role
    if (role) {
        query += ` AND role = ?`;
        values.push(role);
    }

    // Filter by gender
    if (gender) {
        query += ` AND gender = ?`;
        values.push(gender);
    }

    query += ` ORDER BY id DESC LIMIT ? OFFSET ?`;

    values.push(limit, offset);

    const [rows] = await pool.execute(query, values);

    return rows;
};

// Count Users
export const countUsers = async ({
    search,
    role,
    gender
}) => {
    let query = `
        SELECT COUNT(*) AS total
        FROM ${TABLE}
        WHERE 1 = 1
    `;

    const values = [];

    // Search by name
    if (search) {
        query += ` AND name LIKE ?`;
        values.push(`%${search}%`);
    }

    // Filter by role
    if (role) {
        query += ` AND role = ?`;
        values.push(role);
    }

    // Filter by gender
    if (gender) {
        query += ` AND gender = ?`;
        values.push(gender);
    }

    const [rows] = await pool.execute(query, values);

    return Number(rows[0].total);
};

// Update User
export const updateUser = async (userId, data) => {
    const allowedFields = [
        "name",
        "email",
        "phone",
        "profile_image",
        "dob",
        "gender"
    ];

    const fields = Object.keys(data).filter(
        (key) => allowedFields.includes(key)
    );

    if (fields.length === 0) {
        return false;
    }

    const setClause = fields
        .map((field) => `${field} = ?`)
        .join(", ");

    const values = fields.map((field) => data[field]);

    values.push(userId);

    const [result] = await pool.execute(
        `UPDATE ${TABLE}
         SET ${setClause}
         WHERE id = ?`,
        values
    );

    return result.affectedRows > 0;
};
