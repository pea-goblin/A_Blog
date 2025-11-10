import ApiError from '../utils/apiError';
import * as PostModel from '../models/post.model';

export const find = async (options) => {
    const {
        title,
        time,
        category,
        pageSize = 10, // Default page size
        currentPage = 1, // Default current page
    } = options;

    // Tính toán offset cho pagination
    const offset = (currentPage - 1) * pageSize;

    // Service chỉ gọi model với các options đã được làm sạch
    const result = await PostModel.find({ title, time, category, limit: pageSize, offset });

    return result;
};

export const findPost = async (identifier) => {
    const isNumericId = /^\d+$/.test(identifier);
    if (isNumericId) {
        return PostModel.findById(identifier);
    }
    return PostModel.findBySlug(identifier);
}

export const createPost = async (data) => {
    // Business logic: Kiểm tra slug tồn tại
    const existingPost = await PostModel.findBySlug(data.slug);
    if (existingPost) {
        // Ném ra một lỗi cụ thể để controller có thể xử lý
        throw new ApiError(409, "Một bài viết với slug này đã tồn tại.");
    }
    const result = await PostModel.create(data);
    return result;
};