



import express from 'express';
import authRoutes from './auth.routes.js';
// import postRoutes from './posts.routes.js';
// import imageRoutes from './image.routes.js';
// import testRoutes from './test.routes.js';
// import editingPostRoutes from './editing-posts.routes';

const router = express.Router();

router.use('/auth', authRoutes);
// router.use('/posts', postRoutes);
// router.use('/images', imageRoutes);
// router.use('/test', testRoutes);
// router.use('/editing-posts', editingPostRoutes);

const configRoutes = (app) => {
    app.use('/api/', router);
};

export default configRoutes;
