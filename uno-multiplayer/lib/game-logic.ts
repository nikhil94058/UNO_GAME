// Fix for the .pop() error and Role Logic
export const drawCardLogic = (storage: any, playerId: string) => {
  const deck = storage.get("deck");
  if (deck.length === 0) return;

  const card = deck.get(deck.length - 1); // Get last card
  deck.delete(deck.length - 1); // Remove it

  const hands = storage.get("playerHands");
  const hand = hands.get(playerId) || [];
  hand.push(card);
  hands.set(playerId, [...hand]);
};






export const ROLES: RoleType[] = ["SNIPER", "CHEATER", "SHERIFF", "CIVILIAN"];