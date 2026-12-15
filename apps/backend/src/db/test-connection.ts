
import { db, pool } from './index.js';
import { drizzleTest } from './schema.js';

async function main() {
  try {
    const result = await db
      .insert(drizzleTest)
      .values({
        message: 'Primeiro teste do Portal DAAK!',
      })
      .returning();

    console.log('Registro criado:', result);

    const records = await db
      .select()
      .from(drizzleTest);

    console.log('Registros encontrados:', records);
  } catch (error) {
    console.error('Erro ao testar o banco:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();

