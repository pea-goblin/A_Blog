import bcrypt from "bcryptjs";

export const checkHashedPassword = async (rawPassword, hashedPassword) => {
    const isMatch = await bcrypt.compare(rawPassword, hashedPassword);
    return isMatch;
}

export const hashPassword = async (password) => {
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(String(password), salt);

    return hashedPassword;
}
