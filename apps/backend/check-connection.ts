
import dotenv from 'dotenv';
import { Pool } from 'pg';

dotenv.config({ path: '../../.env' });

const connectionString = process.env.DATABASE_DIRECT;

if (!connectionString) {
  throw new Error('DATABASE_POOL não configurada.');
}

const pool = new Pool({
  connectionString,
});

async function main() {
  try {
    console.log('Tentando conectar ao PostgreSQL...');

    const result = await pool.query(`
      SELECT
        current_database() AS database,
        current_user AS user,
        NOW() AS server_time
    `);

    console.log('Conexão estabelecida!');
    console.log(result.rows[0]);
  } catch (error) {
    console.error('Falha na conexão:');

    if (error instanceof Error) {
      console.error('Mensagem:', error.message);

      const pgError = error as Error & {
        code?: string;
        detail?: string;
        hint?: string;
      };

      console.error('Código:', pgError.code);
      console.error('Detalhes:', pgError.detail);
      console.error('Dica:', pgError.hint);
    }

    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();

