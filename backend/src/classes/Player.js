

// classes/Player.js

class Player {
  /**
   * @param {number|string} id - Unique ID for the player
   * @param {string} name - Player's display name
   * @param {string} role - Role in the game (e.g., "normal", "host", "special")
   */
  constructor(id, name, role = "normal") {
    this.id = id;
    this.name = name;
    this.role = role;
    this.cards = []; // Array of Card objects
  }

  // Add a card to player's hand
  addCard(card) {
    this.cards.push(card);
  }

  // Remove a card by index
  removeCard(index) {
    if (index >= 0 && index < this.cards.length) {
      return this.cards.splice(index, 1)[0];
    }
    return null;
  }

  // Show all cards (could be used for debugging or host)
  showCards() {
    return this.cards;
  }

  // Change role
  setRole(role) {
    this.role = role;
  }
}

module.exports = Player;
