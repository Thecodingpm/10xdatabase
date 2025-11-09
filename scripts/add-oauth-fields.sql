-- Add OAuth fields to developers table
ALTER TABLE developers ADD COLUMN IF NOT EXISTS provider VARCHAR(50);
ALTER TABLE developers ADD COLUMN IF NOT EXISTS provider_id VARCHAR(255);
ALTER TABLE developers ADD COLUMN IF NOT EXISTS avatar_url TEXT;

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_developers_provider ON developers(provider, provider_id);
CREATE INDEX IF NOT EXISTS idx_developers_email ON developers(email);

