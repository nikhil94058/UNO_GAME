"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid"; 

export default function Home() {
  const [roomId, setRoomId] = useState("");
  const router = useRouter();

  // 1. Create a new game and redirect
  const createGame = () => {
    const newId = uuidv4().substring(0, 6).toUpperCase(); // Short ID like "A1B2C3"
    router.push(`/room/${newId}`);
  };

  // 2. Join an existing game
  const joinGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomId) router.push(`/room/${roomId.toUpperCase()}`);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-slate-900 text-white">
      <h1 className="text-6xl font-black text-red-600 mb-12 drop-shadow-lg">UNO!</h1>
      
      <div className="space-y-8 w-80">
        <button 
          onClick={createGame}
          className="w-full py-4 bg-red-600 hover:bg-red-700 rounded-xl font-bold text-xl transition-all active:scale-95"
        >
          Create New Game
        </button>

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-slate-700"></div>
          <span className="flex-shrink mx-4 text-slate-500 uppercase text-xs">or</span>
          <div className="flex-grow border-t border-slate-700"></div>
        </div>

        <form onSubmit={joinGame} className="space-y-2">
          <input 
            type="text" 
            placeholder="Enter Room Code"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="w-full p-4 bg-slate-800 rounded-xl text-center font-mono text-xl uppercase outline-none focus:ring-2 ring-red-500"
          />
          <button className="w-full py-2 text-slate-400 hover:text-white transition">
            Join Room
          </button>
        </form>
      </div>
    </div>
  );
}