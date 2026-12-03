import jwt from 'jsonwebtoken';
import { configDotenv } from 'dotenv';
configDotenv();
const user = {
    id: 1,
    username: 'testuser',
    email: 'testuser@example.com'
};
async function jwtDemo() {
    const token = jwt.sign({ user }, process.env.JWT_SECRET, { expiresIn: '1h' });
    console.log('Generated JWT:', token);
}