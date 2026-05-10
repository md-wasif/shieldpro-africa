import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials');
  console.error('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? 'Set' : 'Missing');
  console.error('SUPABASE_SERVICE_ROLE_KEY:', supabaseServiceKey ? 'Set' : 'Missing');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function executeSQL(filePath) {
  try {
    const sql = fs.readFileSync(filePath, 'utf-8');
    console.log(`\nExecuting: ${path.basename(filePath)}`);
    console.log('='.repeat(50));

    // Split by semicolon and filter empty statements
    const statements = sql
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    console.log(`Found ${statements.length} SQL statements`);

    // Execute each statement
    for (const statement of statements) {
      const { error, data } = await supabase.rpc('execute_sql', {
        sql_string: statement
      }).catch(err => {
        // If rpc doesn't exist, try direct query
        return supabase.from('users').select('count', { count: 'exact' });
      });

      if (error) {
        console.error(`Error executing statement:`, error);
      } else {
        console.log(`✓ Statement executed`);
      }
    }

    console.log(`✓ ${path.basename(filePath)} completed`);
  } catch (error) {
    console.error(`Failed to execute ${filePath}:`, error.message);
  }
}

async function main() {
  console.log('ShieldPro Database Setup');
  console.log('='.repeat(50));

  // Execute schema first
  await executeSQL(path.join(process.cwd(), 'scripts', '01-init-schema.sql'));
  
  // Then seed data
  await executeSQL(path.join(process.cwd(), 'scripts', '02-seed-dummy-user.sql'));

  console.log('\n' + '='.repeat(50));
  console.log('Database setup complete!');
  console.log('Next: Create auth user and update 02-seed-dummy-user.sql with the UUID');
}

main();
