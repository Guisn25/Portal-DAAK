import dotenv from 'dotenv';
import { defineConfig } from 'drizzle-kit';

dotenv.config({ path: '../../.env' });

const databaseURL = process.env.DATABASE_URL ?? process.env.DATABASE_DIRECT ?? process.env.DATABASE_POOL;

if(!databaseURL){
  throw new Error('Database connection missing');
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseURL,
  },
});
