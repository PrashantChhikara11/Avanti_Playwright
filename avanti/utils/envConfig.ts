import dotenv from 'dotenv';

dotenv.config();

export const envConfig = {
    baseUrl: process.env.AVANTI_BASE_URL,
    loginUrl: process.env.AVANTI_LOGIN_URL,
    applyUrlHost: process.env.AVANTI_APPLY_URL_HOST,
    defaultTimeout: process.env.DEFAULT_TIMEOUT ? Number(process.env.DEFAULT_TIMEOUT) : undefined,
    navigationTimeout: process.env.NAVIGATION_TIMEOUT ? Number(process.env.NAVIGATION_TIMEOUT) : undefined,
};
