import { Pool } from 'pg';
import env from './env.config';
import logger from '../src/utils/logger';

const pool = new Pool({
    connectionString: env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
})

pool.connect()
    .then(r => {
        logger.info(">>>connected to psqldb:" + env.DATABASE_URL)
    })
    .catch(e => {
        logger.error(">>>error connect to psqldb:", e)
    });

export default {
    query: (text, params) => pool.query(text, params)
};