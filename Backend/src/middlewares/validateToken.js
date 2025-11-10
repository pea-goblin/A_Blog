
import { extractAccessToken } from './../services/token.service';

export const validateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const access_token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null; // Expects "Bearer <token>"

    if (!access_token) {
        return res.status(401).send({ message: 'Access token is missing.' });
    }

    const validAccessToken = extractAccessToken(access_token);

    if (validAccessToken && validAccessToken.user) {
        req.user = validAccessToken.user; // Gắn thông tin user vào request để các route sau có thể dùng
        next();
    } else {
        // Nếu token không hợp lệ hoặc đã hết hạn, trả về lỗi 401.
        // Client sẽ dựa vào lỗi này để gọi API refresh token.
        return res.status(401).json({ message: 'Invalid or expired access token.' });
    }
};
