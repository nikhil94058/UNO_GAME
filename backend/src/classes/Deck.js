// classes/Deck.js
const Card = require("./Card");

class Deck {
  constructor() {
    this.cards = [];
    this.initializeDeck();
    this.shuffle();
  }

  // Initialize a standard UNO deck
  initializeDeck() {
    const colors = ["red", "green", "blue", "yellow"];
    const values = [
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
      "skip",
      "reverse",
      "draw2"
    ];

    // Number and action cards for each color
    colors.forEach(color => {
      values.forEach(value => {
        // Only one 0 card per color
        if (value === 0) {
          this.cards.push(new Card(color, value));
        } else {
          this.cards.push(new Card(color, value));
          this.cards.push(new Card(color, value)); // two of each for 1-9 and actions
        }
      });
    });

    // Wild cards
    for (let i = 0; i < 4; i++) {
      this.cards.push(new Card("wild", "wild"));
      this.cards.push(new Card("wild", "wildDraw4", 4, true));
    }
  }

  // Shuffle the deck using Fisher-Yates algorithm
  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  // Draw a card from the top of the deck
  draw() {
    if (this.cards.length === 0) {
      return null; // Or handle reshuffling discarded pile
    }
    return this.cards.pop();
  }

  // Draw multiple cards
  drawMultiple(count) {
    const drawn = [];
    for (let i = 0; i < count; i++) {
      const card = this.draw();
      if (card) drawn.push(card);
      else break;
    }
    return drawn;
  }

  // Number of cards left in the deck
  remaining() {
    return this.cards.length;
  }
}

module.exports = Deck;
