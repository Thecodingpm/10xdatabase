-- Make password_hash nullable for OAuth users
ALTER TABLE developers ALTER COLUMN password_hash DROP NOT NULL;

