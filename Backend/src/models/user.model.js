import db from "../../config/db.config";

export const getAll = async () => {

};

export const findByEmail = async (email) => {
    const QUERY_GET_USER = `SELECT * FROM users WHERE email = $1;`;
    const result = await db.query(QUERY_GET_USER, [email]);

    return result.rows[0];
};


export const create = async (user) => {
    const QUERY_INSERT_USER = `INSERT INTO users (handle, email, hash_password) values ($1, $2, $3);`;
    const values = [user.handle, user.email, user.password];
    const result = await db.query(QUERY_INSERT_USER, values);
    return result.rowCount;
};
