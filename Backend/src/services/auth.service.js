import * as UserService from "../services/user.service";
import ApiError from "../utils/apiError";
import * as UserModel from '../models/user.model';

import * as PasswordUtil from '../utils/Password';
import * as TokenService from '../services/token.service';

export const registerUser = async (user) => {
    const existInDb = await UserService.existsByEmail(user.email);
    if (existInDb) {
        console.log("User was registered!");
        // Ném ra một lỗi cụ thể để controller có thể xử lý
        throw new ApiError(409, "User was registered!");
    };

    const hashedPassword = await PasswordUtil.hashPassword(user.password);
    user.password = hashedPassword;

    const createdUser = await UserService.create(user);

    if (createdUser) {
        return {
            data: {
                email: user.email,
                handle: user.handle,
            },
            message: "User created!"
        };
    }
    throw new ApiError(500, "Something wrong!");
}


export const loginUser = async (email, password) => {

    const user = await UserService.findByEmail(email);

    // check user eixst?
    if (!user) {
        console.log("User not found!");
        throw new ApiError(404, "User not found!");
    }

    // check password?
    const isMatch = await PasswordUtil.checkHashedPassword(password, user.hash_password);

    if (isMatch === true) {
        console.log("=> Correct credential");
        // user = { handle: user.handle, email: user.email };

        // create tokens
        const access_token = TokenService.getAccessToken(user);
        const refresh_token = TokenService.getRefreshToken(user);

        return {
            data: {
                id: user.id,
                email: user.email,
                handle: user.handle
            },
            access_token: access_token,
            refresh_token: refresh_token,
            message: "Correct credentials"
        };
    }
    throw new ApiError(401, "Incorrect credentials");
};



export const refreshAuthToken = async (refresh_token) => {

    const validRefreshToken = TokenService.extractRefreshToken(refresh_token);

    if (validRefreshToken && validRefreshToken.user) {
        const new_access_token = getAccessToken(validRefreshToken.user);
        return {
            access_token: new_access_token
        };
    } else {
        throw new ApiError(401, "Invalid or expired refresh token!");
    }
};
