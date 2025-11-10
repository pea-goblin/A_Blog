import { Pool } from 'pg';
import config from './';

// const pool = new Pool({
//     user: 'admin1',
//     password: '123456',
//     host: 'localhost',
//     port: 5432,
//     database: 'test'
// });
const pool = new Pool({
    connectionString: config.DATABASE_URL
});


export default {
    query: (text, params) => pool.query(text, params)
};