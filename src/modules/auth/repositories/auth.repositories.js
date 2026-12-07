import pool from "../../../config/db.js";


export const createUser = async ({ name, email, password }) => {
    const [result] = await pool.execute(
        `INSERT INTO users (name, email, password)
         VALUES (?, ?, ?)`,
        [name, email, password]
    );

    return result.insertId;
};

export const findUserByEmail = async (email) => {
    const [rows] = await pool.execute(
        `SELECT id, name, email, password
         FROM users
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] || null;
};


export const findUserById = async (userId) => {
    const [rows] = await pool.execute(
        `SELECT id, name, email
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0] || null;
};


export const findRefreshTokenHash = async (userId) => {
    const [rows] = await pool.execute(
        `SELECT refresh_token
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0]?.refresh_token || null;
};


export const saveRefreshToken = async (userId, tokenHash) => {
    const [result] = await pool.execute(
        `UPDATE users
         SET refresh_token = ?
         WHERE id = ?`,
        [tokenHash, userId]
    );

    return result.affectedRows > 0;
};


export const findAllUsers = async () => {
    const [rows] = await pool.execute(
        `SELECT id, name, email, created_at
         FROM users
         ORDER BY id DESC`
    );

    return rows;
};



