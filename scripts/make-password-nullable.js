const { Pool } = require('pg')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') })

const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  console.error('Please provide DATABASE_URL in your .env.local file.')
  process.exit(1)
}

const pool = new Pool({
  connectionString: databaseUrl,
  ssl: {
    rejectUnauthorized: false
  }
})

async function makePasswordNullable() {
  try {
    console.log('Making password_hash nullable...')
    
    const sqlFile = path.join(__dirname, 'make-password-nullable.sql')
    const sql = fs.readFileSync(sqlFile, 'utf8')
    
    await pool.query(sql)
    
    console.log('✅ password_hash is now nullable!')

  } catch (error) {
    console.error('❌ Error making password_hash nullable:', error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

makePasswordNullable()

