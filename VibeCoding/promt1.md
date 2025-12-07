I am developing a multiplayer Uno game for low-end devices. The project uses React for frontend and Node.js (or optionally Java + React) for backend. The key technical details we discussed:

1. **Architecture:**
   - One device acts as the server (host) but also plays as a normal player.
   - Host shares game state with other players over local network (hotspot or Wi-Fi Direct).
   - Data is encrypted to prevent cheating.

2. **Folder Structure / Classes:**
   - `classes/` : 
       - `Player` (id, role, cards, etc.)
       - `Card` (color, value, power, stackable, etc.)
   - `games_rules/` : contains `rules.js` (not a class) for game logic and validation.
   - `network_management/` : `server.js` for handling WebSocket connections.
   - `app.js` : entry point, can test server.js first.
   - `deck.js` : generates and shuffles cards.
   - `gameState.js` : maintains current game state, players, discard pile, etc.

3. **Key functions discussed:**
   - `Card.isPlayableOn(topCard)` : checks if a card can be played on top of another.
   - `Rules.js` : functions to enforce Uno rules like stackable cards, wilds, draw penalties.
   - `Server.js` : WebSocket server, handles joining players, sending game updates.
   - Host can read game state directly and broadcast updates.

4. **Technical decisions / notes:**
   - We use classes for Player and Card.
   - Deck handles shuffling and dealing cards.
   - No global variables; use modules to manage state.
   - Encryption considered to prevent cheating.
   - Frontend communicates via WebSocket with server host.
   - Initially, app.js just tests server connectivity (`console.log("hello")`).
   - Plan to implement roles, powers, and multiplayer logic step by step.

Please continue helping me with this Uno project, including code structure, network design, and implementation ideas.
