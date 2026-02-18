"use client";

import { useParams } from "next/navigation";
import { RoomProvider } from "../../../liveblocks.config";
import { Providers } from "../../../app/Providers"; 
import GameBoard from "@/components/GameBoard";
import { LiveList, LiveMap } from "@liveblocks/client";

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;

  return (
    <RoomProvider
      id={roomId}
      initialPresence={{ name: "Guest", color: "#333" }}
      initialStorage={{
        deck: new LiveList([]),
        discardPile: new LiveList([]),
        playerHands: new LiveMap(),
        currentPlayerIndex: 0,
        gameStarted: false,
      }}
    >
      <GameBoard roomId={roomId} />
    </RoomProvider>
  );
}