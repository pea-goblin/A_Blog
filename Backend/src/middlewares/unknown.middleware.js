export const unknown = (req, res, next) => {
    res.status(404).json({ error: 'Path does not found!' });
    next();
}