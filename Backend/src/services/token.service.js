import jwt from 'jsonwebtoken';

const TOKEN_KEY = '123456';

// sign token
export const getAccessToken = (user) => {
    try {
        const token = jwt.sign({
            exp: Math.floor(Date.now() / 1000) + (60 * 60),
            user: user
        },
            TOKEN_KEY
        );
        // insert to db;

        return token;
    } catch (error) {
        console.log("ERROR: ", error);
        throw new Error("Failed to generate access token");
    }
};

// sign refresh token
export const getRefreshToken = (user) => {
    try {
        const token = jwt.sign({
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 60),
            user: user
        },
            TOKEN_KEY
        );

        // insert to db;

        return token;
    } catch (error) {
        console.log("ERROR: ", error);
        throw new Error("Failed to generate refresh token");
    }
};

export const extractRefreshToken = (token) => {
    try {
        const decoded = jwt.verify(token, TOKEN_KEY);
        return decoded;
    } catch (error) {
        console.log("ERROR: ", error);
        return { "message": "Cannot extract refresh token! " };
    }
};

export const extractAccessToken = (token) => {
    try {
        const decoded = jwt.verify(token, TOKEN_KEY);
        return decoded;
    } catch (error) {
        console.log("ERROR: ", error);
        return { "message": "Cannot extract access token! " };
    }
};

export const getNewTokens = (user) => {
    const access_token = getAccessToken(user);
    const refresh_token = getRefreshToken(user);
    return { access_token, refresh_token };
};
