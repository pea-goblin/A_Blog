import db from "../../config/db.config";

export const find = async (options) => {
    const {
        title,
        time,
        offset,
        category,
        limit
    } = options;

    // Whitelist an toàn cho giá trị của ORDER BY
    const order = (String(time).toUpperCase() === 'OLDEST') ? 'ASC' : 'DESC';
    let QUERY_GET_TOTAL = `SELECT COUNT(*) FROM posts `;
    let QUERY_GET_POSTS = `SELECT * FROM posts  `;
    const values = [];

    let paramIndex = 1;

    if (category !== "none") {
        QUERY_GET_TOTAL += ` WHERE category = $${paramIndex}`;
        QUERY_GET_POSTS += ` WHERE category = $${paramIndex++}`;
        values.push(category);
    }

    if (title && title.trim() !== '' && category !== "none") {
        QUERY_GET_TOTAL += ` AND title ILIKE $${paramIndex} COLLATE vi_VN_utf8`;
        QUERY_GET_POSTS += ` AND title ILIKE $${paramIndex++} COLLATE vi_VN_utf8`;
        values.push(`%${title.trim()}%`);
    } else if (title && title.trim() !== '' && category === "none") {
        QUERY_GET_TOTAL += ` WHERE title ILIKE $${paramIndex} COLLATE vi_VN_utf8`;
        QUERY_GET_POSTS += ` WHERE title ILIKE $${paramIndex++} COLLATE vi_VN_utf8`;
        values.push(`%${title.trim()}%`);
    };
    // console.log("Q total: ", QUERY_GET_TOTAL);
    // console.log("Q total: ", QUERY_GET_POSTS);

    const totalRecord = await db.query(QUERY_GET_TOTAL, values);
    QUERY_GET_POSTS += ` ORDER BY
     updated_at ${order}
    LIMIT $${paramIndex++}
    OFFSET $${paramIndex++}`;

    values.push(limit, offset);

    // Vẫn còn lỗ hổng SQL Injection ở đây.
    const posts = await db.query(QUERY_GET_POSTS, values);
    // console.log("findPosts.post: ", posts);
    // console.log("count: ", totalRecord.rows[0].count);
    const returnObj = {
        count: totalRecord.rows[0].count
        , rows: posts.rows
    };
    // console.log(returnObj);
    return returnObj || [];
}

export const findById = async (id) => {
    const QUERY_GET_POST_BY_ID = `SELECT * FROM posts WHERE id = $1; `;
    const values = [id];
    const post = await db.query(QUERY_GET_POST_BY_ID, values);
    console.log("findById.post: ", post);
    return post.rows[0] || {};
};

export const findBySlug = async (slug) => {
    console.log("slug" + slug);
    const QUERY_GET_POST_BY_SLUG = `SELECT * FROM posts where slug = $1; `;
    const values = [slug];
    const post = await db.query(QUERY_GET_POST_BY_SLUG, values);
    console.log("findBySlug.post: ", post);
    return post.rows[0] || {};
};

export const create = async (data) => {
    console.log('post: ', data);
    const QUERY_INSERT_POST = `INSERT INTO posts(title, content, author_id, slug, image_cover, category, views) values($1, $2, $3, $4, $5, $6, $7) RETURNING id; `;
    const values = [data.title, data.content, data.authorId, data.slug, data.imageCover, data.category, data.views];
    const result = await db.query(QUERY_INSERT_POST, values);

    console.log("handleCreatePost.service: ", result);
    return result.rows[0].id;
};
