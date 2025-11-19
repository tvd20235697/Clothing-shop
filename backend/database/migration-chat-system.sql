-- Migration: Add Chat System Tables
-- Run this script to add new chat system to existing database

USE FashionStoreDB;
GO

-- Update contact_messages table to add reply fields
IF NOT EXISTS (SELECT * FROM sys.columns WHERE object_id = OBJECT_ID(N'contact_messages') AND name = 'reply')
BEGIN
    ALTER TABLE contact_messages ADD reply NVARCHAR(MAX);
    ALTER TABLE contact_messages ADD replied_at DATETIME2;
    ALTER TABLE contact_messages ADD replied_by NVARCHAR(255);
END
GO

-- Create Conversations Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'conversations')
BEGIN
    CREATE TABLE conversations (
        id BIGINT PRIMARY KEY IDENTITY(1,1),
        user_id BIGINT NOT NULL,
        user_name NVARCHAR(255) NOT NULL,
        user_email NVARCHAR(255) NOT NULL,
        subject NVARCHAR(500),
        is_read BIT DEFAULT 0,
        last_message_at DATETIME2,
        last_message_preview NVARCHAR(200),
        last_sender NVARCHAR(10),
        created_at DATETIME2 DEFAULT GETDATE(),
        updated_at DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
    
    -- Create indexes
    CREATE INDEX idx_conversations_user_id ON conversations(user_id);
    CREATE INDEX idx_conversations_is_read ON conversations(is_read);
    CREATE INDEX idx_conversations_last_message_at ON conversations(last_message_at);
END
GO

-- Create Messages Table
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'messages')
BEGIN
    CREATE TABLE messages (
        id BIGINT PRIMARY KEY IDENTITY(1,1),
        conversation_id BIGINT NOT NULL,
        sender_type NVARCHAR(10) NOT NULL,
        sender_name NVARCHAR(255),
        content NVARCHAR(MAX) NOT NULL,
        is_read BIT DEFAULT 0,
        created_at DATETIME2 DEFAULT GETDATE(),
        FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
    );
    
    -- Create indexes
    CREATE INDEX idx_messages_conversation_id ON messages(conversation_id);
    CREATE INDEX idx_messages_sender_type ON messages(sender_type);
    CREATE INDEX idx_messages_is_read ON messages(is_read);
END
GO

PRINT 'Chat system migration completed successfully!';
GO




