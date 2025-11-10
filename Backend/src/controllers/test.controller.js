import * as TestService from '../services/test.service';
import asyncHandler from 'express-async-handler';

export const testDb = asyncHandler(async (req, res) => {
    // Controller gọi service và nhận lại data
    const cars = await TestService.getAllCars();

    // Controller gửi response
    res.status(200).json(cars);
});
