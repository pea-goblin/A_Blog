import EditingServices from '../services/editing.service.js';
import asyncHandler from 'express-async-handler';



export const getEditingPosts = asyncHandler(async (req, res) => {
    // Dữ liệu đã được Zod validation và làm sạch ở middleware
    const email = req.params.email;

    // Controller chỉ gọi service, không cần biết logic bên trong
    const posts = await EditingServices.getPosts(email);
    res.status(200).send(posts);
});

export const createEditingPost = asyncHandler(async (req, res) => {
    // Dữ liệu đã được Zod validation và làm sạch ở middleware
    const data = req.body;

    const postData = {
        ...data,
        authorId: req.user.id, // Lấy từ middleware validateToken
    };

    // Controller chỉ gọi service, không cần biết logic bên trong
    const newPostId = await EditingServices.createPost(postData);
    res.status(201).json({ message: "Editing Post created successfully!", postId: newPostId });
});

