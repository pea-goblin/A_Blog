import http from 'http';
import app from './src/index.js';
import env from './config/env.config.js';
import logger from './src/utils/logger.js';

const PORT = env.PORT;

const server = http.createServer(app);

const startServer = async () => {
    server.listen(PORT, () => {
        logger.info(`>>>Server is running on ${PORT}`);
    });
};

startServer();
