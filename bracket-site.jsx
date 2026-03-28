import React, { useState } from "react";

export default function BracketApp() {
  const [teams, setTeams] = useState(["Team 1", "Team 2", "Team 3", "Team 4"]);
  const [matches, setMatches] = useState([
    { id: 1, teamA: "Team 1", teamB: "Team 2", winner: "" },
    { id: 2, teamA: "Team 3", teamB: "Team 4", winner: "" },
  ]);

  const setWinner = (id, team) => {
    setMatches(matches.map(m => m.id === id ? { ...m, winner: team } : m));
  };

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl font-bold mb-4">Simple Bracket</h1>

      <div className="grid grid-cols-2 gap-6">
        {matches.map(match => (
          <div key={match.id} className="border p-4 rounded-2xl shadow">
            <p className="font-semibold">Match {match.id}</p>

            <button
              className={`block w-full mt-2 p-2 rounded ${match.winner === match.teamA ? "bg-green-300" : "bg-gray-200"}`}
              onClick={() => setWinner(match.id, match.teamA)}
            >
              {match.teamA}
            </button>

            <button
              className={`block w-full mt-2 p-2 rounded ${match.winner === match.teamB ? "bg-green-300" : "bg-gray-200"}`}
              onClick={() => setWinner(match.id, match.teamB)}
            >
              {match.teamB}
            </button>

            {match.winner && (
              <p className="mt-3 text-sm">Winner: {match.winner}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
