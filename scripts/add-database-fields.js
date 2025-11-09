const { Pool } = require('pg')
require('dotenv').config({ path: '.env.local' })

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})

async function addDatabaseFields() {
  try {
    console.log('Adding database connection fields to projects table...')
    
    // Read SQL file
    const fs = require('fs')
    const path = require('path')
    const sqlFile = path.join(__dirname, 'add-database-fields.sql')
    const sql = fs.readFileSync(sqlFile, 'utf8')
    
    // Execute SQL
    await pool.query(sql)
    
    console.log('✅ Database fields added successfully!')
    console.log('\nNew columns added:')
    console.log('  - database_url')
    console.log('  - database_host')
    console.log('  - database_name')
    console.log('  - database_user')
    console.log('  - database_password')
    console.log('  - database_port')
    console.log('  - neon_project_id')
    console.log('  - neon_branch_id')
    
  } catch (error) {
    console.error('❌ Error adding database fields:', error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

addDatabaseFields()

