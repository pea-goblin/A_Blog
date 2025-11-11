import db from './../../config/db.config';

const QUERY_GET_ALL_CARS = 'SELECT * FROM cars;';

export const getAllCars = async () => {
    try {
        const result = await db.query(QUERY_GET_ALL_CARS);
        return result.rows;
    } catch (error) {
        console.error(error);
        throw new Error('Failed to get cars from database');
    }
}
