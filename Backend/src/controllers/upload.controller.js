import * as UpLoadService from '../services/upload.service';
import asyncHandler from 'express-async-handler';


export const uploadImage = asyncHandler(async (req, res) => {
    const file = req.file;
    if (!file) {
        res.status(400);
        throw new Error("No file uploaded.");
    };

    const buffer = file.buffer;
    const result = await UpLoadService.uploadImageStream(buffer);

    res.status(201).json(result);
});

export const getImages = asyncHandler(async (req, res) => {

    const result = await UpLoadService.findAllImages();

    // API nên trả về một object có cấu trúc, không chỉ là một mảng
    res.status(200).json({ message: "Images fetched successfully", data: result });
});
