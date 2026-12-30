import { useState } from "react";
import type { TeamMember } from "../types/pokemon";
import { fetchNatures } from "../api/nature";

interface NatureProps {
  member: TeamMember;
  onUpdate: (updates: Partial<TeamMember>) => void;
}

function NatureSelector({ member, onUpdate }: NatureProps) {
  const [allNatures, setAllNatures] = useState<string[] | null>(null);
  const [query, setQuery] = useState("");

  function handleType(search: string) {
    setQuery(search);
    if (allNatures === null) {
      fetchNatures().then((names) => {
        setAllNatures(names);
      });
    }
  }
  const search = query.toLowerCase();
  const natureMatches =
    allNatures === null || search === ""
      ? []
      : allNatures.filter((name) => name.includes(search)).slice(0, 8);

  function pickNature(selectedNature: string) {
    onUpdate({ nature: selectedNature });
    setQuery("");
  }

  return (
    <div>
      <h3>Nature:</h3>
      <button>{member.nature ?? "Pick a nature"}</button>
      {
        <input
          value={query}
          onChange={(e) => handleType(e.target.value)}
          placeholder="Search natures..."
        />
      }
      {natureMatches.map((nature) => (
        <div key={nature}>
          <button onClick={() => pickNature(nature)}>{nature}</button>
        </div>
      ))}
    </div>
  );
}

export default NatureSelector;
