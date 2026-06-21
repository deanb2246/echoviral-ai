import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function query<T>(sql: string): Promise<T[]> {
  try {
    // Escape for bash double quotes
    const escapedSql = sql.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$').replace(/`/g, '\\`');
    const { stdout, stderr } = await execAsync(`team-db "${escapedSql}"`);
    
    if (stderr && !stderr.includes('team-db')) {
      console.error('team-db stderr:', stderr);
    }
    
    return JSON.parse(stdout);
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export async function execute(sql: string): Promise<void> {
  try {
    const escapedSql = sql.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\$/g, '\\$').replace(/`/g, '\\`');
    await execAsync(`team-db "${escapedSql}"`);
  } catch (error) {
    console.error('Database execution error:', error);
    throw error;
  }
}
