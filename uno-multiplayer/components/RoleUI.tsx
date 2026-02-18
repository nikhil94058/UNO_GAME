"use client";

import { RoleType } from "../liveblocks.config";

// --- 1. ROLE LEGEND (The Guide for the Lobby) ---
export function RoleLegend() {
  const roles = [
    { 
        name: "SNIPER", 
        power: "Targeted Assassination", 
        desc: "Force ANY specific player to draw cards equal to the player count. Best used on players with 1 card left.",
        color: "text-red-500",
        border: "border-red-500/30"
    },
    { 
        name: "CHEATER", 
        power: "System Infiltration", 
        desc: "The only role that can play a card that doesn't match color or number. Use once to bypass rules.",
        color: "text-purple-500",
        border: "border-purple-500/30"
    },
    { 
        name: "SHERIFF", 
        power: "Identity Arrest", 
        desc: "Guess a player's role. If you catch a Sniper/Cheater, they draw 6. If you are wrong, you draw 3.",
        color: "text-blue-500",
        border: "border-blue-500/30"
    },
    { 
        name: "HACKER", 
        power: "Mainframe Peek", 
        desc: "See exactly what the top card of the deck is before anyone else. Can be used up to 3 times.",
        color: "text-cyan-400",
        border: "border-cyan-400/30"
    },
    { 
        name: "CIVILIAN", 
        power: "Color Bomb", 
        desc: "Standard player. Can dump all cards of the same color from their hand in a single turn.",
        color: "text-slate-400",
        border: "border-slate-500/20"
    },
  ];

  return (
    <div className="space-y-3 w-full max-w-md">
      {roles.map((r) => (
        <div key={r.name} className={`bg-white/5 border ${r.border} p-3 rounded-2xl backdrop-blur-sm`}>
          <div className="flex justify-between items-center mb-1">
            <span className={`font-black text-xs tracking-widest ${r.color}`}>{r.name}</span>
            <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded-full text-yellow-500 font-bold uppercase">
                {r.power}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 leading-relaxed">{r.desc}</p>
        </div>
      ))}
    </div>
  );
}

// --- 2. ROLE BADGE (Small pill for ID) ---
export function RoleBadge({ role }: { role: RoleType }) {
  const colors = {
    SNIPER: "bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.5)]",
    CHEATER: "bg-purple-600 shadow-[0_0_15px_rgba(147,51,234,0.5)]",
    SHERIFF: "bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.5)]",
    HACKER: "bg-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]",
    CIVILIAN: "bg-slate-600",
  };

  return (
    <div className={`${colors[role]} px-4 py-1.5 rounded-full text-[11px] font-black text-white uppercase border border-white/20 tracking-wider`}>
      {role}
    </div>
  );
}

// --- 3. ROLE ABILITY UI (Buttons and Instruction) ---
export function RoleAbilityButton({ 
    role, 
    used, 
    hackerUses = 0,
    onActivate 
}: { 
    role: RoleType, 
    used: boolean, 
    hackerUses?: number,
    onActivate: () => void 
}) {
  // Logic to determine if button is disabled
  const isHackerExhausted = role === "HACKER" && hackerUses >= 3;
  const isDisabled = used || isHackerExhausted;

  return (
    <div className="flex flex-col gap-2 mt-4">
      {/* Small helper text */}
      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-tighter">
        {role === "HACKER" ? `${3 - hackerUses} peeks remaining` : "One-time use power"}
      </p>
      
      <button
        disabled={isDisabled}
        onClick={onActivate}
        className={`w-full px-4 py-3 rounded-xl font-black text-[11px] transition-all transform active:scale-95 ${
          isDisabled 
          ? "bg-slate-800 text-slate-600 cursor-not-allowed grayscale" 
          : "bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-[0_0_20px_rgba(251,191,36,0.4)]"
        }`}
      >
        {isDisabled ? "POWER EXHAUSTED" : `EXECUTE ${role} ABILITY`}
      </button>

      {/* Role specific hint */}
      <div className="bg-white/5 p-2 rounded-lg border border-white/5">
        <p className="text-[9px] text-slate-400 italic">
            {role === "SNIPER" && "Hint: Select a target from the list above."}
            {role === "HACKER" && "Hint: The card will appear in an alert."}
            {role === "SHERIFF" && "Hint: Click a player to Arrest them."}
            {role === "CHEATER" && "Hint: Just click any card in your hand."}
            {role === "CIVILIAN" && "Hint: Use Color Bomb to dump your hand."}
        </p>
      </div>
    </div>
  );
}