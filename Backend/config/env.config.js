import dotenv from 'dotenv';
dotenv.config();
import logger from "../src/utils/logger";

const NODE_ENV = process.env.NODE_ENV;

const DATABASE_URL = NODE_ENV === 'DEV'
    ? process.env.DEV_DATABASE_URL
    : NODE_ENV === 'TEST'
        ? process.env.TEST_DATABASE_URL
        : process.env.PRODUCTION_DATABASE_URL;


const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;
const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
const PORT = process.env.PORT || 3030;


const envVars = {
    PORT,
    NODE_ENV,
    DATABASE_URL,
    CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET,
    CLOUDINARY_CLOUD_NAME,
}

for (const [key, value] of Object.entries(envVars)) {
    logger.info(">>>🌍 Loaded ENV var:", key, "=", value);
}

export default envVars;
