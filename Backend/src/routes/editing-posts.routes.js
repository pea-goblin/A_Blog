import express from 'express';
import EditingController from '../controllers/editing.controller';
import { validateToken } from '../middlewares/validateToken.js';

const router = express.Router();

// router.post(
//     '/create',
//     validateToken,
//     validate(createPostSchema), // 1. Truyền Zod schema vào middleware validate
//     EditingController.createEditingPost       // 2. Controller được gọi sau khi validate thành công
// );


// router.post('/create', EditingController.createEditingPost);
// router.get('/:identifier', EditingController.getEditingPosts);
export default router;
