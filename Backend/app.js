import http from 'http';
import app from './src/index.js';
const PORT = process.env.PORT || 3030;

const server = http.createServer(app);

const startServer = async () => {
    server.listen(PORT, () => {
        console.log(`Server is running on ${PORT}`);
    });
};

startServer();
