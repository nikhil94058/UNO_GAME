"use client";

import { RoomProvider } from "../liveblocks.config";
import { LiveList, LiveMap } from "@liveblocks/client";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <RoomProvider
      id="my-uno-room"
      initialPresence={{ name: "Guest", color: "#333" }}
      initialStorage={{
        deck: new LiveList([]),
        discardPile: new LiveList([]),
        playerHands: new LiveMap(),
        currentPlayerIndex: 0,
        gameStarted: false,
      }}
    >
      {children}
    </RoomProvider>
  );
}