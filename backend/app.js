// app.js
const { wss } = require('./src/networks/Server');

// Simple check
console.log('UNO server is running. Waiting for players to connect...');

// Keep the process alive
process.stdin.resume();
