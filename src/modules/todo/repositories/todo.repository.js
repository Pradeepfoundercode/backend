import db from "../../../config/db.js";


export const createTodoRepository = async ({
  userId,
  name,
  description,
  status,
}) => {
  const [result] = await db.execute(
    `INSERT INTO todos
        (user_id, name, description, status)
        VALUES (?, ?, ?, ?)`,
    [userId, name, description, status],
  );

  return result.insertId;
};

// Get Todo by ID and User ID
export const findTodoById = async (todoId, userId) => {
  const [rows] = await db.execute(
    `SELECT id, user_id, name, description, status, created_at, updated_at
         FROM todos
         WHERE id = ? AND user_id = ?
         LIMIT 1`,
    [todoId, userId],
  );

  return rows[0] || null;
};

// Get All Todos
export const findAllTodos = async ({
  userId,
  search,
  status,
  limit,
  offset,
}) => {
  let query = `
        SELECT id, user_id, name, description, status,
               created_at, updated_at
        FROM todos
        WHERE user_id = ?
    `;

  const values = [userId];

  // Search by name
  if (search) {
    query += ` AND name LIKE ?`;
    values.push(`%${search}%`);
  }

//   SELECT * FROM todos
// WHERE user_id = ?
// AND name LIKE ?

  // Filter by status
  if (status) {
    query += ` AND status = ?`;
    values.push(status);
  }

  query += ` ORDER BY id DESC LIMIT ? OFFSET ?`;

  values.push(limit, offset);

//   [
//     userId,
//     "%react%",
//     "pending",
//     3,
//     3
// ]

// query
// SELECT *
// FROM todos
// WHERE user_id = ?
// AND name LIKE ?
// AND status = ?
// ORDER BY id DESC
// LIMIT ?
// OFFSET ?

  const [rows] = await db.execute(query, values);

  return rows;
};

// Count Todos
export const countTodos = async ({ userId, search, status }) => {
  let query = `
        SELECT COUNT(*) AS total
        FROM todos
        WHERE user_id = ?
    `;

  const values = [userId];

  if (search) {
    query += ` AND name LIKE ?`;
    values.push(`%${search}%`);
  }

  if (status) {
    query += ` AND status = ?`;
    values.push(status);
  }

  const [rows] = await db.execute(query, values);

  return rows[0].total;
};




export const updateTodoRepo = async ({
    todoId,
    userId,
    name,
    description,
    status
}) => {
    const [result] = await db.execute(
        `UPDATE todos
         SET name = ?, description = ?, status = ?
         WHERE id = ? AND user_id = ?`,
        [name, description, status, todoId, userId]
    );

    return result.affectedRows;
};


export const deleteTodoRepo = async (todoId, userId) => {
    const [result] = await db.execute(
        `DELETE FROM todos
         WHERE id = ? AND user_id = ?`,
        [todoId, userId]
    );

    return result.affectedRows;
};