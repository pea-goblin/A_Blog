import { errorHandler } from './error.middleware';
import { upload } from './multer.middleware';
import { unknown } from './unknown.middleware';
import { validate } from './validate.middleware';

export default {
    errorHandler,
    upload,
    unknown,
    validate
}

