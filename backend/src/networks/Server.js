// network/serve.js
const WebSocket = require('ws');

// Server configuration
const PORT = 8080;
const wss = new WebSocket.Server({ port: PORT });

let clients = []; // store connected players
let gameState = null; // this will be imported or passed from GameState.js

console.log(`UNO server running on ws://localhost:${PORT}`);

// Broadcast message to all clients
function broadcast(message, exclude = null) {
  clients.forEach(client => {
    if (client !== exclude && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

// On new connection
wss.on('connection', (ws) => {
  console.log('New player connected!');
  clients.push(ws);

  // Send current game state to the new client
  if (gameState) {
    ws.send(JSON.stringify({ type: 'updateGameState', data: gameState }));
  }

  ws.on('message', (msg) => {
    const message = JSON.parse(msg);

    switch (message.type) {
      case 'playCard':
        // validate & update gameState here
        // then broadcast updated state
        // Example: playCard(playerId, card, gameState)
        broadcast({ type: 'updateGameState', data: gameState });
        break;

      case 'drawCard':
        // handle draw card logic
        broadcast({ type: 'updateGameState', data: gameState });
        break;

      case 'chat':
        // optional: broadcast chat
        broadcast({ type: 'chat', data: message.data }, ws);
        break;

      default:
        console.log('Unknown message type:', message.type);
    }
  });

  ws.on('close', () => {
    console.log('Player disconnected!');
    clients = clients.filter(c => c !== ws);
  });
});

module.exports = { wss, broadcast };
