// classes/GameState.js
const Deck = require("./Deck");
const Player = require("./Player");

class GameState {
  constructor(playerIds) {
    this.players = playerIds.map(id => new Player(id));
    this.deck = new Deck();
    this.discardPile = [];
    this.currentTurn = 0; // index in players array
    this.direction = 1; // 1 for clockwise, -1 for counter-clockwise

    // Deal 7 cards to each player
    this.players.forEach(player => {
      player.hand = this.deck.drawMultiple(7);
    });

    // Flip the first card to start the game
    this.activeCard = this.deck.draw();
    this.discardPile.push(this.activeCard);
  }

  // Move to next player's turn
  nextTurn() {
    this.currentTurn =
      (this.currentTurn + this.direction + this.players.length) %
      this.players.length;
  }

  // Play a card
  playCard(playerId, cardIndex) {
    const player = this.players.find(p => p.id === playerId);
    const card = player.hand[cardIndex];

    if (!card.isPlayableOn(this.activeCard)) {
      return false; // Cannot play this card
    }

    // Remove card from player's hand
    player.hand.splice(cardIndex, 1);

    // Put it on discard pile
    this.discardPile.push(card);
    this.activeCard = card;

    // Apply special rules
    this.applyCardEffect(card);

    return true;
  }

  // Apply effects for special cards
  applyCardEffect(card) {
    switch (card.value) {
      case "skip":
        this.nextTurn(); // skip next player
        break;
      case "reverse":
        this.direction *= -1;
        break;
      case "draw2":
        this.nextTurn();
        this.players[this.currentTurn].hand.push(...this.deck.drawMultiple(2));
        break;
      case "wildDraw4":
        this.nextTurn();
        this.players[this.currentTurn].hand.push(...this.deck.drawMultiple(4));
        break;
      case "wild":
        // color change can be handled by player selecting color
        break;
      default:
        break;
    }
    // Move to next turn
    this.nextTurn();
  }

  // Get current player's id
  getCurrentPlayer() {
    return this.players[this.currentTurn].id;
  }

  // Check if game is over
  isGameOver() {
    return this.players.some(player => player.hand.length === 0);
  }

  // Get winner id
  getWinner() {
    const winner = this.players.find(player => player.hand.length === 0);
    return winner ? winner.id : null;
  }
}

module.exports = GameState;
