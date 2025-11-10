import bcrypt from "bcryptjs";

const checkHashedPassword = async (rawPassword, hashedPassword) => {
    const isMatch = await bcrypt.compare(rawPassword, hashedPassword);
    return isMatch;
}

export default checkHashedPassword;