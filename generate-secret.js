// generate-secret.js
const crypto = require('crypto');

const secret = crypto.randomBytes(64).toString('hex');
console.log('Generated JWT Secret:\n');
console.log(secret);
console.log('\nStore this secret securely and use it in your environment variables.');
// Save this to a .env file or your environment configuration