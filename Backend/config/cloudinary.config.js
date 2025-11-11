import { v2 as cloudinary } from 'cloudinary';
import env from './env.config';
import logger from '../src/utils/logger';

cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
});

cloudinary.config();

cloudinary.api.ping()
    .then(r => {
        logger.info(">>>connected to coundinary");
    })
    .catch(e => {
        logger.error("failed to connect coundinary:", e);
    })

export default cloudinary;
