'use client';
import axios from "axios";

type Car = {
    brand: string;
    model: string;
    year: number;
};

async function fetchCars(): Promise<Car[]> {
    try {
        const response = await axios.get(`http://localhost:3030/testDb`);
        return response.data
    }
    catch (error) {
        console.error('ERROR ', error);
        throw (error);
    }
    finally {

    };
};

export default async function TestClientCars() {

    const cars = await fetchCars();
    // const cars = []
    return (
        <>
            <h1>Test connect DB cars table </h1>
            <ul>
                {cars?.map((car) => {
                    return (<li key={car.model}>{car.model}, {car.brand}, {car.year}</li>)
                })}
            </ul>
        </>
    );
}