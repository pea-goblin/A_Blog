
import * as AuthService from '../services/auth.service';
import asyncHandler from 'express-async-handler';

export const register = asyncHandler(async (req, res) => {

    const userToRegister = {
        handle: req.body.handle,
        email: req.body.email,
        password: req.body.password
    };

    const result = await AuthService.registerUser(userToRegister);

    res.status(201).json(result);
});


export const login = asyncHandler(async (req, res) => {

    const email = req.body.email;
    const rawPassword = req.body.password;

    const result = await AuthService.loginUser(email, rawPassword);

    // Logic set cookie được chuyển về controller
    res.cookie('refresh_token', result.refresh_token, {
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        httpOnly: true,
        credentials: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
    });

    // Không gửi refresh_token về cho client trong body
    delete result.refresh_token;

    res.status(200).json(result);
});

export const refreshToken = asyncHandler(async (req, res) => {
    const refresh_token = req.cookies.refresh_token;
    const result = await AuthService.refreshAuthToken(refresh_token);

    res.status(200).json(result);
});
