import EditingModel from '../models/editing-post.model.js';
import PostModel from '../models/post.model.js';

export const createPost = async (data) => {
    // Business logic: Kiểm tra slug tồn tại
    const existingPost = await PostModel.findBySlug(data.slug);
    if (existingPost) {
        // Ném ra một lỗi cụ thể để controller có thể xử lý
        throw new ApiError(409, "Slug này đã tồn tại.");
    }
    const result = await EditingModel.create(data);

    return result;
};

export const getPosts = async (authorEmail) => {
    const result = EditingModel.findByUserEmail(authorEmail);

    return result;
}
