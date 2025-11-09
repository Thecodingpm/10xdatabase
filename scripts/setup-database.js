const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')

// Get database URL from environment or command line
const databaseUrl = process.env.DATABASE_URL || process.argv[2]

if (!databaseUrl) {
  console.error('Please provide DATABASE_URL as environment variable or argument')
  console.error('Usage: node scripts/setup-database.js <DATABASE_URL>')
  process.exit(1)
}

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: {
    rejectUnauthorized: false
  }
})

async function setupDatabase() {
  try {
    console.log('Connecting to database...')
    
    // Read SQL file
    const sqlFile = path.join(__dirname, 'setup-db.sql')
    const sql = fs.readFileSync(sqlFile, 'utf8')
    
    // Execute SQL
    console.log('Running database schema...')
    await pool.query(sql)
    
    console.log('✅ Database setup completed successfully!')
    console.log('\nTables created:')
    console.log('  - developers')
    console.log('  - projects')
    console.log('  - users')
    console.log('  - sessions')
    
  } catch (error) {
    console.error('❌ Error setting up database:', error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

setupDatabase()

