-- Add database connection fields to projects table
ALTER TABLE projects 
ADD COLUMN IF NOT EXISTS database_url TEXT,
ADD COLUMN IF NOT EXISTS database_host TEXT,
ADD COLUMN IF NOT EXISTS database_name TEXT,
ADD COLUMN IF NOT EXISTS database_user TEXT,
ADD COLUMN IF NOT EXISTS database_password TEXT,
ADD COLUMN IF NOT EXISTS database_port INTEGER DEFAULT 5432,
ADD COLUMN IF NOT EXISTS neon_project_id TEXT,
ADD COLUMN IF NOT EXISTS neon_branch_id TEXT;

-- Add index for faster lookups
CREATE INDEX IF NOT EXISTS idx_projects_neon_project_id ON projects(neon_project_id);

