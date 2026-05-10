import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase environment variables')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  db: { schema: 'public' }
})

async function setupDatabase() {
  try {
    // Read the SQL schema file
    const schemaPath = path.join(__dirname, '01-init-schema.sql')
    const schemaSql = fs.readFileSync(schemaPath, 'utf-8')

    // Split by semicolon and execute each statement
    const statements = schemaSql
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0)

    console.log(`Executing ${statements.length} SQL statements...`)

    for (const statement of statements) {
      try {
        const { error } = await supabase.rpc('exec', { sql: statement })
        if (error) {
          console.warn(`Warning: ${error.message}`)
        } else {
          console.log(`✓ Executed: ${statement.substring(0, 50)}...`)
        }
      } catch (err) {
        console.warn(`Could not execute statement: ${statement.substring(0, 50)}...`)
      }
    }

    console.log('✓ Database setup completed!')
  } catch (error) {
    console.error('Database setup failed:', error)
    process.exit(1)
  }
}

setupDatabase()
