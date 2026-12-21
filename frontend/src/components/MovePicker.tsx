import { useState } from "react";
import type { TeamMember } from "../types/pokemon";
import { canSetMove } from "../rules/moveRules";

interface MovePickerProps {
  member: TeamMember;
  onUpdate: (updates: Partial<TeamMember>) => void;
}

function MovePicker({ member, onUpdate }: MovePickerProps) {
  const [activeSlot, setActiveSlot] = useState(0);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  // PokeAPI names look like "thunder-punch", so turn spaces into dashes
  const search = query.trim().toLowerCase().replaceAll(" ", "-");
  const matches = search
    ? member.species.learnableMoves
        .filter((move) => move.includes(search))
        .slice(0, 8)
    : [];

  function pickMove(move: string) {
    const result = canSetMove(member, move);
    if (!result.ok) {
      setError(result.reason);
      return;
    }
    onUpdate({
      moves: member.moves.map((old, i) => (i === activeSlot ? move : old)),
    });
    setQuery("");
    setError("");
  }

  return (
    <div>
      <h3>Moves</h3>
      {member.moves.map((move, i) => (
        <button
          key={i}
          onClick={() => setActiveSlot(i)}
          style={{ fontWeight: i === activeSlot ? "bold" : "normal" }}
        >
          {move ?? `Move ${i + 1}`}
        </button>
      ))}
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search moves..."
      />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {matches.map((move) => (
        <div key={move}>
          <button onClick={() => pickMove(move)}>{move}</button>
        </div>
      ))}
    </div>
  );
}

export default MovePicker;
