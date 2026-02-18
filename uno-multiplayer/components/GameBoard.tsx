"use client";
import { useStorage, useMutation, useOthers, useSelf } from "../liveblocks.config";
import { createDeck, ROLES, drawCardsForPlayer } from "../lib/uno";
import { LiveList, LiveMap } from "@liveblocks/client";

export default function GameBoard({ roomId }: { roomId: string }) {
  const gameStarted = useStorage((root) => root.gameStarted);
  const others = useOthers();
  const me = useSelf();

  const startGame = useMutation(({ storage }) => {
    const fullDeck = createDeck();
    const allIds = [me!.connectionId.toString(), ...others.map(o => o.connectionId.toString())].sort();
    const hands = new LiveMap();
    const roles = new LiveMap();

    allIds.forEach(id => {
      hands.set(id, fullDeck.splice(0, 7));
      const randomRole = ROLES[Math.floor(Math.random() * ROLES.length)];
      roles.set(id, { role: randomRole, abilityUsed: false, hackerUses: 0 });
    });

    storage.set("deck", new LiveList(fullDeck));
    storage.set("discardPile", new LiveList([fullDeck.pop()]));
    storage.set("playerHands", hands);
    storage.set("playerRoles", roles);
    storage.set("gameStarted", true);
    storage.set("direction", 1);
    storage.set("currentPlayerIndex", 0);
  }, [others, me]);

  if (!me) return <div className="h-screen bg-black flex items-center justify-center text-white">Connecting...</div>;
  if (!gameStarted) return (
    <div className="h-screen bg-slate-900 flex flex-col items-center justify-center text-white">
        <h1 className="text-4xl font-black mb-8">UNO: Role Edition</h1>
        <button onClick={() => startGame()} className="px-12 py-4 bg-red-600 rounded-full font-bold">START GAME</button>
    </div>
  );

  return <GameTable />;
}

function GameTable() {
  const me = useSelf();
  const storage = useStorage((root) => root);
  const others = useOthers();
  const myId = me!.connectionId.toString();

  const { discardPile, deck, currentPlayerIndex, playerHands, playerRoles, direction } = storage;
  const allIds = [myId, ...others.map(o => o.connectionId.toString())].sort();
  const isMyTurn = allIds[currentPlayerIndex] === myId;
  const myHand = playerHands.get(myId) || [];
  const myRole = playerRoles.get(myId);
  const topCard = discardPile[discardPile.length - 1];

  // --- ROLE ACTIONS ---
  const useSniper = useMutation(({ storage }, target: string) => {
    drawCardsForPlayer(storage, target, allIds.length); // Penalty = number of players
    storage.get("playerRoles").set(myId, { ...myRole!, abilityUsed: true });
  }, [myRole]);

  const useHacker = useMutation(({ storage }) => {
    const nextCard = storage.get("deck").get(storage.get("deck").length - 1);
    alert(`HACKER: Next card is ${nextCard.color} ${nextCard.value}`);
    storage.get("playerRoles").set(myId, { ...myRole!, hackerUses: myRole!.hackerUses + 1 });
  }, [myRole]);

  const useSheriff = useMutation(({ storage }, target: string, guess: string) => {
    const actualRole = storage.get("playerRoles").get(target)?.role;
    if (actualRole === guess) {
        alert("CORRECT! They draw 6.");
        drawCardsForPlayer(storage, target, 6);
    } else {
        alert("WRONG! You draw 3.");
        drawCardsForPlayer(storage, myId, 3);
    }
    storage.get("playerRoles").set(myId, { ...myRole!, abilityUsed: true });
  }, [myRole]);

  const playCard = useMutation(({ storage }, cardId: string) => {
    const hand = storage.get("playerHands").get(myId);
    const cardIdx = hand.findIndex((c: any) => c.id === cardId);
    const card = hand[cardIdx];

    const isCheating = myRole?.role === "CHEATER" && !myRole.abilityUsed;
    if (card.color === topCard.color || card.value === topCard.value || card.color === "wild" || isCheating) {
      if (isCheating && card.color !== topCard.color && card.value !== topCard.value) {
        storage.get("playerRoles").set(myId, { ...myRole!, abilityUsed: true });
      }
      hand.splice(cardIdx, 1);
      storage.get("playerHands").set(myId, [...hand]);
      storage.get("discardPile").push(card);
      storage.set("currentPlayerIndex", (currentPlayerIndex + direction + allIds.length) % allIds.length);
    }
  }, [topCard, myRole, direction, currentPlayerIndex]);

  return (
    <div className="h-screen bg-emerald-900 text-white p-4 flex flex-col items-center justify-between relative overflow-hidden">
      
      {/* ROLE ACTION MENU (Top Left) */}
      <div className="absolute top-4 left-4 bg-black/40 p-4 rounded-2xl border border-white/10 w-64 backdrop-blur-md">
        <p className="text-[10px] font-bold text-emerald-400 mb-2">IDENTITY: {myRole?.role}</p>
        
        <div className="space-y-2">
            {myRole?.role === "SNIPER" && !myRole.abilityUsed && (
                <div>
                    <p className="text-[9px] mb-1">Shoot Player:</p>
                    <div className="flex gap-1">{others.map(o => <button key={o.connectionId} onClick={() => useSniper(o.connectionId.toString())} className="bg-red-600 px-2 py-1 text-[10px] rounded">P{o.connectionId}</button>)}</div>
                </div>
            )}
            {myRole?.role === "HACKER" && myRole.hackerUses < 3 && (
                <button onClick={() => useHacker()} className="w-full bg-cyan-600 py-1 rounded text-xs">PEEK DECK ({3-myRole.hackerUses} left)</button>
            )}
            {myRole?.role === "SHERIFF" && !myRole.abilityUsed && (
                <div>
                     <p className="text-[9px] mb-1 text-blue-300 tracking-tighter">Arrest (Guess Cheater/Sniper):</p>
                     {others.map(o => <button key={o.connectionId} onClick={() => useSheriff(o.connectionId.toString(), "CHEATER")} className="bg-blue-600 px-1 mr-1 text-[8px] rounded">Arrest P{o.connectionId}</button>)}
                </div>
            )}
        </div>
      </div>

      <div className="mt-20 flex gap-8 items-center">
         <div className="w-24 h-36 bg-slate-800 rounded-xl border-4 border-slate-700 flex items-center justify-center font-bold text-red-500">UNO ({deck.length})</div>
         <div className="w-28 h-40 rounded-xl border-4 border-white flex items-center justify-center text-4xl font-bold" style={{backgroundColor: topCard.color}}>{topCard.value}</div>
      </div>

      <div className="flex -space-x-8 pb-10">
        {myHand.map((c: any) => (
          <div key={c.id} onClick={() => isMyTurn && playCard(c.id)} className="w-24 h-36 rounded-xl border-2 border-white flex items-center justify-center text-2xl font-bold shadow-xl cursor-pointer hover:-translate-y-8 transition-all" style={{backgroundColor: c.color}}>{c.value}</div>
        ))}
      </div>
    </div>
  );
}