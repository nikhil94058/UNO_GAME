uno-game/
├── src/
│   ├── classes/
│   │   ├── Player.js        // Player class
│   │   ├── Card.js          // Card class
│   │   ├── Deck.js          // Deck handling (shuffle, draw)
│   │   └── GameState.js     // Current game state, player list, discard pile, turn index
│   │
│   ├── game_rules/
│   │   ├── Rules.js         // Core game rules (play card validation, stacking, special cards)
│   │   ├── TurnManager.js   // Turn logic, skip/reverse handling
│   │   └── Scoring.js       // Optional: scoring or winning conditions
│   │
│   ├── network_management/
│   │   ├── Server.js        // WebSocket server, player connections
│   │   └── MessageHandler.js// Handle actions from clients
│   │
│   └── index.js             // Entry point to start server
├── package.json
└── README.md
