const crypto = require('crypto');
const sessions = {};

function createSession(userId) {
  const token = crypto.randomBytes(16).toString('hex');
  sessions[token] = userId;
  return token;
}

function verifySession(token) {
  return sessions[token];
}

module.exports = { createSession, verifySession };
