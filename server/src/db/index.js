import { Pool } from 'pg';
import { env } from '../config/env.js';

export const pool = new Pool({
    connectionString: env.databaseUrl,
});

pool.on('error', (err) => {
 console.error('Unexpected error on idle PostgreSQL client', err);
});

export function query(text, params) {
    return pool.query(text, params);
}