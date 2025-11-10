import cloudinary from "../../config/cloudinary.config";
import * as ImageModel from '../models/image.model';

export const uploadImageStream = async (buffer) => {
    // Nếu result không có public_id, nghĩa là upload thất bại
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(async (error, uploadedResult) => {
            if (error) {
                return reject(error);
            } else {
                // Dùng `uploadedResult` thay vì `result` không tồn tại
                const image = {
                    public_id: uploadedResult.public_id,
                    version: uploadedResult.version,
                    format: uploadedResult.format,
                    url: uploadedResult.secure_url // Luôn dùng secure_url
                }

                await ImageModel.saveUrl(image.url);

                resolve(uploadedResult);
            }
        }).end(buffer);
    });

};


export const findAllImages = async () => {
    const result = await ImageModel.findAllUrls();
    return result;
}