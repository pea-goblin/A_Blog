import * as UserModel from '../models/user.model';

export const existsByEmail = async (email) => {
    const user = await findByEmail(email);
    return !!user;
};

export const findByEmail = async (email) => {
    const result = await UserModel.findByEmail(email);
    return result;
};

export const findAll = async () => {
    // Implementation pending
};

export const create = async (user) => {
    const result = await UserModel.create(user);
    return result;
};
