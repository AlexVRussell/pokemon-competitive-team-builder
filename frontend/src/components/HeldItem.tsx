import { useState } from "react";
import type { TeamMember } from "../types/pokemon";
import { fetchItems } from "../api/items.ts";

interface ItemProps {
  member: TeamMember;
  onUpdate: (updates: Partial<TeamMember>) => void;
}

function HeldItem({ member, onUpdate }: ItemProps) {
  const [allItems, setAllItems] = useState<string[] | null>(null);
  const [query, setQuery] = useState("");

  function handleType(search: string) {
    setQuery(search);
    if (allItems === null) {
      fetchItems().then((names) => {
        setAllItems(names);
      });
    }
  }
  const search = query.toLowerCase();
  const itemMatches =
    allItems === null || search === ""
      ? []
      : allItems.filter((name) => name.includes(search));

  function pickItem(item: string) {
    // include a duplicate rule when time permits
    onUpdate({ heldItem: item });
    setQuery("");
  }

  return (
    <div>
      <h3>Held Item: {member.heldItem ?? "none"}</h3>
      <input
        value={query}
        onChange={(e) => handleType(e.target.value)}
        placeholder="Search items..."
      />
      {/* FOR EACH name IN matches: a button showing the name, onClick → pickItem(name) */}
      {itemMatches.map((item) => (
        <div key={item}>
          <button onClick={() => pickItem(item)}>{item}</button>
        </div>
      ))}
    </div>
  );
}

export default HeldItem;
