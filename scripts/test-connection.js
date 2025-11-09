const { Pool } = require('pg')
require('dotenv').config({ path: '.env.local' })

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
})

async function testConnection() {
  try {
    console.log('Testing database connection...')
    const result = await pool.query('SELECT NOW()')
    console.log('✅ Database connected successfully!')
    console.log('Current time:', result.rows[0].now)
    
    // Check if tables exist
    const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
    `)
    console.log('\n📊 Tables found:')
    tables.rows.forEach(row => {
      console.log(`  - ${row.table_name}`)
    })
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message)
    process.exit(1)
  } finally {
    await pool.end()
  }
}

testConnection()

