import express from 'express';
import { testDb } from '../controllers/test.controller';
import { validateToken } from '../middlewares/validateToken';

const router = express.Router();

router.get('/testDb', validateToken, testDb);

export default router;