
import { db, pool } from './index.js';
import { dockerTest } from './schema.js';

async function main() {
  try {
    const result = await db
      .insert(dockerTest)
      .values({
        message: 'Primeiro teste do Docker!',
      })
      .returning();

    console.log('Registro criado:', result);

    const records = await db
      .select()
      .from(dockerTest);

    console.log('Registros encontrados:', records);
  } catch (error) {
    console.error('Erro ao testar o banco:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();

