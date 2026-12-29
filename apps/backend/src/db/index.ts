import dotenv from 'dotenv';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';

dotenv.config({ path: '../../.env' });

const connectionString = process.env.DATABASE_URL ?? process.env.DATABASE_DIRECT ?? process.env.DATABASE_POOL;

if(!connectionString){
  throw new Error('Database connection not set');
}

export const pool = new Pool({
  connectionString,
});

export const db = drizzle({
  client: pool,
});
