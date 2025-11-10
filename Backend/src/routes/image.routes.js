import express from "express";

import * as ImageController from '../controllers/upload.controller';
import upload from "../middlewares/multer.middleware";

const router = express.Router();

router.get('/', ImageController.getImages);

router.post('/upload', upload.single("imageCover"), ImageController.uploadImage);

export default router;
