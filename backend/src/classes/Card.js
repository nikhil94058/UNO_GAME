// classes/Card.js

class Card {
  /**
   * @param {string} color - Card color ("red", "green", "blue", "yellow", "wild")
   * @param {string|number} value - Card value (0-9, "skip", "reverse", "draw2", "wild", "wildDraw4")
   * @param {number} power - Optional numeric power for internal game logic
   * @param {boolean} canStack - Whether this card can be stacked (like +2 or +4)
   */
  constructor(color, value, power = 0, canStack = false) {
    this.color = color;
    this.value = value;
    this.power = power;
    this.canStack = canStack;
  }

  // Check if this card can be played on top of another card
isPlayableOn(topCard) {
  // If both are Wild Draw 4
  if (topCard.value === "wildDraw4" && this.value === "wildDraw4") {
    return true;
  }

  // If top card is +2 or +4, allow stacking with same type or +4
  if (
    (topCard.value === "draw2" && this.value === "draw2") ||
    this.value === "wildDraw4"
  ) {
    return true;
  }

  // Normal UNO rules
  return this.color === topCard.color || this.value === topCard.value || this.color === "wild";
}

 

  // Display card nicely
  toString() {
    return `${this.color} ${this.value}`;
  }
}

module.exports = Card;
