import { z } from 'zod';

export const createPostSchema = z.object({
    body: z.object({
        title: z.string({
            required_error: 'Title không được để trống',
        }).min(1, { message: 'Title không được để trống' }),

        slug: z.string({
            required_error: 'Slug không được để trống',
        }).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
            message: 'Slug không hợp lệ. Chỉ dùng chữ thường, số, và dấu gạch ngang.'
        }),

        content: z.string({
            required_error: 'Content không được để trống',
        }).min(1, { message: 'Nội dung không được để trống' }),

        category: z.enum(['mix', 'it', 'skill', 'psychology'], {
            errorMap: () => ({ message: 'Category không hợp lệ' })
        }),

        // imageCover là một URL string, không bắt buộc
        imageCover: z.string().url({ message: "Định dạng URL ảnh không hợp lệ" }).optional().or(z.literal('')),
    }),
});