import { ZodError } from "zod";

const validate = (schema) => async (req, res, next) => {
    try {
        await schema.parseAsync({
            body: req.body,
            query: req.query,
            params: req.params
        });
        return next();

    } catch (error) {
        if (error instanceof ZodError) {
            const errorMessages = error.errors?.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message
            }));
            return res.status(400).json({ success: false, errors: errorMessages });
        }
        return next(error);
    }
};

export default validate;