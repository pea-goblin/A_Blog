import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import configRoutes from './routes';
import dotenv from 'dotenv';
import errorHandler from './middlewares/error.middleware';

const app = express();
dotenv.config();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

configRoutes(app);

app.use('*', (req, res) => {
    res.status(404).json({ error: 'Path does not found!' });
});

app.use(errorHandler);

export default app;
