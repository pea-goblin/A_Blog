import * as PostController from '../controllers/posts.controller';

import validate from '../middlewares/validate.middleware';
import { validateToken } from '../middlewares/validateToken';
import { createPostSchema } from '../validation/post.validation';
import express from 'express';
const router = express.Router();

// Gộp 2 route thành 1, controller sẽ xử lý phần còn lại
router.get('/:identifier', PostController.getPost);
router.get('/', PostController.getPosts);


router.post(
    '/create',
    validateToken,
    validate(createPostSchema), // 1. Truyền Zod schema vào middleware validate
    PostController.createPost       // 2. Controller được gọi sau khi validate thành công
);


export default router;