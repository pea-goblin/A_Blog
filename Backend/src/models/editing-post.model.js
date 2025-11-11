
import db from '../../config/db.config.js';
import { findByEmail } from './user.model.js';

export const findByUserEmail = async (email) => {
    const author = await findByEmail(email);
    const values = [author.id];
    const QUERY_GET_EDITING_POST_BY_AUTHOR = `SELECT * FROM editing_posts WHERE author_id = $1;`;
    const results = await db.query(QUERY_GET_EDITING_POST_BY_AUTHOR, values);

    return results.rows || [];
}

export const create = async (data) => {
    const QUERY_INSERT_EDITING_POST = `INSERT INTO EDITING_POSTS(title, content, author_id, slug, image_cover, category, description) values($1, $2, $3, $4, $5, $6, $7) RETURNING id;`;
    const values = [data.title, data.content, data.authorId, data.slug, data.imageCover, data.description];
    const result = await db.query(QUERY_INSERT_EDITING_POST, values);

    return result.rows[0].id;
}

export const save = async (data) => {
    const QUERY_UPDATE_EDITING_POST =
        `UPDATE editing_posts 
        SET title = $1, content = $2, author_id = $3,
        slug = $4, image_cover = $5, category = $6, description = $7
        WHERE id= $8`;

    const values = [data.title, data.content, data.authorId, data.slug, data.imageCover, data.description, data.id];
    const result = db.query(QUERY_UPDATE_EDITING_POST, values);

    console.log(result);
    return result;
}