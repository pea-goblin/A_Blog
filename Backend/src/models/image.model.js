
import db from "../../config/db.config";

export const saveUrl = async (url) => {
    const QUERY_INSERT_URL_IMAGES = `INSERT INTO url_images (url) values ($1);`;
    const values = [url];
    const result = await db.query(QUERY_INSERT_URL_IMAGES, values);
    return result.rowCount;
};

export const findAllUrls = async () => {
    const QUERY_GET_ALL_URL_IMAGES = `SELECT * FROM url_images;`;
    const result = await db.query(QUERY_GET_ALL_URL_IMAGES);
    return result.rows;
};
