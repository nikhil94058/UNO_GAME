"use client";


import { createClient } from "@liveblocks/client";
import { createRoomContext } from "@liveblocks/react";
import { LiveMap, LiveList } from "@liveblocks/client";
const client = createClient({
  publicApiKey: process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY!,
});

// 1. Presence: Data about each user (e.g., their name, cursor, or if they are "Ready")
type Presence = {
  name: string;
  color: string;
};

// 2. Storage: The shared game state (The Deck, Discard Pile, Turn Index)
type Card = {
  id: string;
  color: "red" | "blue" | "green" | "yellow" | "wild";
  value: string; // "0"-"9", "skip", "reverse", "draw2", etc.
};

export type RoleType = "SNIPER" | "CHEATER" | "SHERIFF" | "HACKER" | "CIVILIAN";

export type PlayerRole = {
  role: RoleType;
  abilityUsed: boolean;
  hackerUses: number; // Max 3
};

type Storage = {
  deck: LiveList<Card>;
  discardPile: LiveList<Card>;
  playerHands: LiveMap<string, Card[]>;
  playerRoles: LiveMap<string, PlayerRole>;
  currentPlayerIndex: number;
  direction: number; // 1 or -1 for Reverse
  gameStarted: boolean;
};







export const {
  RoomProvider,
  useStorage,
  useMutation,
  useOthers,
  useSelf,
} = createRoomContext<Presence, Storage>(client);