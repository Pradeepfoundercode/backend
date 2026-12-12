import pool from "../../../config/db.js";

// Find existing conversation or create new one
export const findOrCreateConversation = async (userId, otherUserId) => {
  // Always keep smaller ID first
  const userOneId = Math.min(Number(userId), Number(otherUserId));
  const userTwoId = Math.max(Number(userId), Number(otherUserId));

  const query = `
        INSERT INTO conversations (user_one_id, user_two_id)
        VALUES (?, ?)
        ON DUPLICATE KEY UPDATE id = LAST_INSERT_ID(id)
    `;

  const [result] = await pool.execute(query, [userOneId, userTwoId]);

  // Get created or existing conversation
  const [rows] = await pool.execute(
    `SELECT * FROM conversations WHERE id = ?`,
    [result.insertId],
  );

  return rows[0];
};

// Get all conversations of logged-in user
export const getUserConversations = async (userId) => {
  const query = `
        SELECT
            c.id AS conversation_id,
            c.created_at,
            c.updated_at,

            u.id AS other_user_id,
            u.name AS other_user_name,
            u.email AS other_user_email,
            u.profile_image AS other_user_profile_image,

            m.id AS last_message_id,
            m.sender_id AS last_message_sender_id,
            m.content AS last_message_content,
            m.message_type AS last_message_type,
            m.attachment_url AS last_message_attachment,
            m.created_at AS last_message_at

        FROM conversations c

        INNER JOIN users u
            ON u.id = CASE
                WHEN c.user_one_id = ?
                THEN c.user_two_id
                ELSE c.user_one_id
            END

        LEFT JOIN messages m
            ON m.id = (
                SELECT m2.id
                FROM messages m2
                WHERE m2.conversation_id = c.id
                ORDER BY m2.id DESC
                LIMIT 1
            )

        WHERE c.user_one_id = ?
           OR c.user_two_id = ?

        ORDER BY COALESCE(m.created_at, c.created_at) DESC
    `;

  const [rows] = await pool.execute(query, [userId, userId, userId]);

  return rows;
};

// Send message
export const sendMessageRepository = async ({
  conversationId,
  senderId,
  content,
  messageType,
  attachmentUrl,
}) => {
  // Insert only if sender belongs to this conversation
  const insertQuery = `
        INSERT INTO messages (
            conversation_id,
            sender_id,
            content,
            message_type,
            attachment_url
        )
        SELECT ?, ?, ?, ?, ?
        WHERE EXISTS (
            SELECT 1
            FROM conversations
            WHERE id = ?
              AND (user_one_id = ? OR user_two_id = ?)
        )
    `;

  const [result] = await pool.execute(insertQuery, [
    conversationId,
    senderId,
    content,
    messageType,
    attachmentUrl,
    conversationId,
    senderId,
    senderId,
  ]);

  // No row inserted means conversation doesn't exist
  // or sender is not a participant
  if (result.affectedRows === 0) {
    return null;
  }

  const [rows] = await pool.execute(
    `
        SELECT
            m.*,
            u.name AS sender_name,
            u.profile_image AS sender_profile_image
        FROM messages m
        INNER JOIN users u ON u.id = m.sender_id
        WHERE m.id = ?
        `,
    [result.insertId],
  );

  return rows[0];
};

// Get message history
export const getMessageHistoryRepository = async (
  conversationId,
  userId,
  limit,
  offset,
) => {
  const query = `
        SELECT
            m.id,
            m.conversation_id,
            m.sender_id,
            m.content,
            m.message_type,
            m.attachment_url,
            m.reply_to_message_id,
            m.edited_at,
            m.deleted_at,
            m.created_at,

            CASE
    WHEN m.sender_id = ? THEN EXISTS (
        SELECT 1
        FROM message_reads mr
        WHERE mr.message_id = m.id
          AND mr.user_id = CASE
              WHEN c.user_one_id = m.sender_id
              THEN c.user_two_id
              ELSE c.user_one_id
          END
    )
    ELSE 0
END AS is_read,

            u.name AS sender_name,
            u.profile_image AS sender_profile_image

        FROM messages m

        INNER JOIN users u
            ON u.id = m.sender_id

        INNER JOIN conversations c
            ON c.id = m.conversation_id

        WHERE m.conversation_id = ?
          AND (c.user_one_id = ? OR c.user_two_id = ?)

        ORDER BY m.id DESC

        LIMIT ? OFFSET ?
    `;

  const [rows] = await pool.execute(query, [
    userId,
    conversationId,
    userId,
    userId,
    limit,
    offset
]);

  return rows.reverse();
};

export const isConversationParticipant = async (conversationId, userId) => {
  const query = `
        SELECT id
        FROM conversations
        WHERE id = ?
        AND (user_one_id = ? OR user_two_id = ?)
        LIMIT 1
    `;

  const [rows] = await pool.execute(query, [conversationId, userId, userId]);

  return rows.length > 0;
};

// Mark all unread incoming messages as read
export const markMessagesAsReadRepository = async (conversationId, userId) => {
  // Find messages which are not read by this user
  const [unreadMessages] = await pool.execute(
    `
        SELECT m.id
        FROM messages m
        LEFT JOIN message_reads mr
            ON mr.message_id = m.id
            AND mr.user_id = ?
        WHERE m.conversation_id = ?
          AND m.sender_id != ?
          AND mr.id IS NULL
        `,
    [userId, conversationId, userId],
  );

  if (unreadMessages.length === 0) {
    return [];
  }

  // Insert read receipts
  await pool.execute(
    `
        INSERT IGNORE INTO message_reads (
            message_id,
            user_id
        )
        SELECT
            m.id,
            ?
        FROM messages m
        WHERE m.conversation_id = ?
          AND m.sender_id != ?
        `,
    [userId, conversationId, userId],
  );

  return unreadMessages.map((message) => Number(message.id));
};
