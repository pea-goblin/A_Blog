import axios from 'axios';

// Biến để theo dõi request làm mới token
let isRefreshing = false;
// Hàng đợi chứa các request bị lỗi 401
let failedQueue = [];

const instance = axios.create({
    baseURL: 'http://localhost:3030/api',
    timeout: 5000,
});

instance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

instance.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Nếu lỗi là 401 và request gốc không phải là request refresh token
        if (error.response?.status === 401 && !originalRequest._retry) {
            if (isRefreshing) {
                // Nếu đang có một request refresh token chạy, thêm request này vào hàng đợi
                return new Promise(function (resolve, reject) {
                    failedQueue.push({ resolve, reject });
                }).then(token => {
                    originalRequest.headers['Authorization'] = 'Bearer ' + token;
                    return axios(originalRequest);
                });
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const { data } = await instance.post('/auth/refresh-token');
                const newAccessToken = data.access_token;
                localStorage.setItem('token', newAccessToken);
                instance.defaults.headers.common['Authorization'] = 'Bearer ' + newAccessToken;
                originalRequest.headers['Authorization'] = 'Bearer ' + newAccessToken;
                processQueue(null, newAccessToken);
                return instance(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError, null);
                // Xử lý lỗi refresh token (ví dụ: xóa token, chuyển hướng về trang login)
                localStorage.removeItem('token');
                console.error('Could not refresh token.', refreshError);
                // window.location = '/login';
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

export default instance;
