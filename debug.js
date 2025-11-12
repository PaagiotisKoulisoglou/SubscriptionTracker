// debug.js
import dotenv from 'dotenv';

dotenv.config({ path: './.env.development.local' });

console.log('--- ENV VARIABLES ---');
console.log('PORT:', process.env.PORT);
console.log('SERVER_URL:', process.env.SERVER_URL);
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('DB_URI:', process.env.DB_URI);
console.log('JWT_SECRET:', process.env.JWT_SECRET);
console.log('JWT_EXPIRES_IN:', process.env.JWT_EXPIRES_IN);
console.log('ARCJET_KEY:', process.env.ARCJET_KEY);
console.log('ARCJET_ENV:', process.env.ARCJET_ENV);
console.log('QSTASH_URL:', process.env.QSTASH_URL);
console.log('QSTASH_TOKEN:', process.env.QSTASH_TOKEN);
console.log('EMAIL_PASSWORD:', process.env.EMAIL_PASSWORD);
console.log('---------------------');
