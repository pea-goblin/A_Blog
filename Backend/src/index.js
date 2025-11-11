import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import configRoutes from './routes';
import middlewares from './middlewares';
import logger from './utils/logger';

const app = express();

app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

configRoutes(app);

app.use('/', middlewares.unknown);

app.use(middlewares.errorHandler);

export default app;
