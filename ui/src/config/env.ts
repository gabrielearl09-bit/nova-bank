
import dotenv from 'dotenv';

const environment = process.env.TEST_ENV || 'local';

dotenv.config({
    path: `.env.${environment}`
});

function getRequiredEnv(key: string): string {
    const value = process.env[key];

    if (!value) {
        throw new Error(`Missing environment variable: ${key}`);
    }

    return value;
}   

export const env = {
    environment,
    baseURL: getRequiredEnv('BASE_URL'),
    apiURL: getRequiredEnv('API_URL'),
    email: getRequiredEnv('TEST_EMAIL'),
    password: getRequiredEnv('TEST_PASSWORD')
};
