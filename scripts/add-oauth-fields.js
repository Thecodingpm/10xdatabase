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

async function addOAuthFields() {
  try {
    console.log('Adding OAuth fields to developers table...')
    
    const sqlFile = path.join(__dirname, 'add-oauth-fields.sql')
    const sql = fs.readFileSync(sqlFile, 'utf8')
    
    await pool.query(sql)
    
    console.log('✅ OAuth fields added successfully!')
    console.log('\nNew columns added:')
    console.log('  - provider')
    console.log('  - provider_id')
    console.log('  - avatar_url')

  } catch (error) {
    console.error('❌ Error adding OAuth fields:', error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

addOAuthFields()

