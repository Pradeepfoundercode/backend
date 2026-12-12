CREATE DATABASE IF NOT EXISTS railway;

USE railway;




CREATE TABLE IF NOT EXISTS users (
     id BIGINT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15) DEFAULT NULL,
    profile_image VARCHAR(255) DEFAULT NULL,
    dob DATE DEFAULT NULL,
    gender ENUM('male', 'female', 'other') DEFAULT NULL,
    role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    is_verified TINYINT(1) NOT NULL DEFAULT 0,
    refresh_token TEXT DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY unique_email (email)
);


CREATE TABLE IF NOT EXISTS conversations (
    id BIGINT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    user_one_id BIGINT(10) UNSIGNED NOT NULL,
    user_two_id BIGINT(10) UNSIGNED NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    UNIQUE KEY unique_user_pair (user_one_id, user_two_id),

    CONSTRAINT fk_conversation_user_one
    FOREIGN KEY (user_one_id) REFERENCES users(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_conversation_user_two
    FOREIGN KEY (user_two_id) REFERENCES users(id)
    ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS messages (
    id BIGINT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    conversation_id BIGINT(10) UNSIGNED NOT NULL,
    sender_id BIGINT(10) UNSIGNED NOT NULL,
    content TEXT DEFAULT NULL,
    message_type ENUM('text', 'image') NOT NULL DEFAULT 'text',
    attachment_url VARCHAR(500) DEFAULT NULL,
    reply_to_message_id BIGINT(10) UNSIGNED DEFAULT NULL,
    edited_at TIMESTAMP NULL DEFAULT NULL,
    deleted_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    INDEX idx_conversation_created (conversation_id, created_at, id),
    INDEX idx_sender_id (sender_id),

    CONSTRAINT fk_message_conversation
    FOREIGN KEY (conversation_id) REFERENCES conversations(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_message_sender
    FOREIGN KEY (sender_id) REFERENCES users(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_message_reply
    FOREIGN KEY (reply_to_message_id) REFERENCES messages(id)
    ON DELETE SET NULL
);

--
CREATE TABLE IF NOT EXISTS message_reads (
    id BIGINT(10) UNSIGNED NOT NULL AUTO_INCREMENT,
    message_id BIGINT(10) UNSIGNED NOT NULL,
    user_id BIGINT(10) UNSIGNED NOT NULL,
    read_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    UNIQUE KEY unique_message_reader (message_id, user_id),
    INDEX idx_user_read (user_id, read_at),

    CONSTRAINT fk_message_reads_message
    FOREIGN KEY (message_id) REFERENCES messages(id)
    ON DELETE CASCADE,

    CONSTRAINT fk_message_reads_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE
);






-- Database dobara create kaise karoge?
-- MySQL terminal mein:

-- mysql -u root -p < database/schema.sql