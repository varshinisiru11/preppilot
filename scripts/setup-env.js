// Creates server/.env and client/.env from the .env.example files if they do not exist yet.
// The JWT secret is generated randomly. Existing .env files are never overwritten.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const targets = [
  { dir: 'server', secret: true },
  { dir: 'client', secret: false },
];

targets.forEach(({ dir, secret }) => {
  const example = path.join(root, dir, '.env.example');
  const target = path.join(root, dir, '.env');
  if (fs.existsSync(target)) {
    console.log(`${dir}/.env already exists, leaving it as it is`);
    return;
  }
  let text = fs.readFileSync(example, 'utf8');
  if (secret) text = text.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${crypto.randomBytes(32).toString('hex')}`);
  fs.writeFileSync(target, text);
  console.log(`Created ${dir}/.env`);
});

console.log('\nNext: if you use MongoDB Atlas, put your connection string in server/.env as MONGO_URI.');
console.log('The default is a local MongoDB at mongodb://127.0.0.1:27017/preppilot.');
