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
  gender,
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
      gender || null,
    ],
  );

  return result.insertId;
};

// Find user by email (Login + Register)
export const findUserByEmail = async (email) => {
  const [rows] = await pool.execute(
    `SELECT
            id,
            name,
            email,
            password,
            phone,
            profile_image,
            dob,
            gender,
            role,
            is_verified,
            created_at,
            updated_at
         FROM ${TABLE}
         WHERE email = ?
         LIMIT 1`,
    [email],
  );

  return rows[0] || null;
};

// Find user by ID (Profile)
export const findUserById = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT
            id, name, email, phone, profile_image,
            dob, gender, role, is_verified,
            created_at, updated_at
         FROM ${TABLE}
         WHERE id = ?
         LIMIT 1`,
    [userId],
  );

  return rows[0] || null;
};

// Find saved refresh token
export const findRefreshToken = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT refresh_token
         FROM ${TABLE}
         WHERE id = ?
         LIMIT 1`,
    [userId],
  );

  return rows[0]?.refresh_token || null;
};

// Save refresh token
export const saveRefreshToken = async (userId, refreshToken) => {
  const [result] = await pool.execute(
    `UPDATE ${TABLE}
         SET refresh_token = ?
         WHERE id = ?`,
    [refreshToken, userId],
  );

  return result.affectedRows > 0;
};

// Get all users
export const findAllUsers = async () => {
  const [rows] = await pool.execute(
    `SELECT
            id, name, email, phone, profile_image,
            dob, gender, role, is_verified,
            created_at, updated_at
         FROM ${TABLE}
         ORDER BY id DESC`,
  );

  return rows;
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
