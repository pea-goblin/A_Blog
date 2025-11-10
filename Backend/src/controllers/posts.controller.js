import * as PostService from '../services/posts.service';
import asyncHandler from 'express-async-handler';


export const getPosts = asyncHandler(async (req, res) => {
    const { title, time, category, pageSize, currentPage } = req.query;

    const posts = await PostService.find({ title, time, category, pageSize, currentPage });
    res.status(200).send(posts);
});


export const getPost = asyncHandler(async (req, res) => {
    const { identifier } = req.params;

    if (!identifier) {
        return res.status(400).send('Missing post identifier.');
    };
    // Controller chỉ cần gọi 1 hàm service duy nhất
    const post = await PostService.findPost(identifier);

    return res.status(200).send(post);
});

export const createPost = asyncHandler(async (req, res) => {
    // Dữ liệu đã được Zod validation và làm sạch ở middleware
    const data = req.body;

    const postData = {
        ...data,
        authorId: req.user.id, // Lấy từ middleware validateToken
        views: 0,
    };

    // Controller chỉ gọi service, không cần biết logic bên trong
    const newPostId = await PostService.createPost(postData);
    res.status(201).json({ message: "Post created successfully!", postId: newPostId });
});
