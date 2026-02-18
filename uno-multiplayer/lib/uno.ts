


export const createDeck = () => {
  const colors = ["red", "blue", "green", "yellow"];
  const values = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "skip", "reverse", "draw2"];
  let deck: any[] = [];

  colors.forEach((color) => {
    values.forEach((value) => {
      deck.push({ id: Math.random().toString(), color, value });
      if (value !== "0") deck.push({ id: Math.random().toString(), color, value });
    });
  });
  
  // Add Wilds
  for (let i = 0; i < 4; i++) {
    deck.push({ id: Math.random().toString(), color: "wild", value: "wild" });
    deck.push({ id: Math.random().toString(), color: "wild", value: "wild4" });
  }

  return deck.sort(() => Math.random() - 0.5);
};

export const ROLES: any[] = ["SNIPER", "CHEATER", "SHERIFF", "HACKER", "CIVILIAN"];

// Helper to draw cards correctly for any player
export const drawCardsForPlayer = (storage: any, playerId: string, count: number) => {
  const deck = storage.get("deck");
  const hands = storage.get("playerHands");
  const hand = hands.get(playerId) || [];
  
  for (let i = 0; i < count; i++) {
    if (deck.length === 0) break;
    const card = deck.get(deck.length - 1);
    deck.delete(deck.length - 1);
    hand.push(card);
  }
  hands.set(playerId, [...hand]);
};