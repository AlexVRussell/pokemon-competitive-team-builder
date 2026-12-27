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
  const [isEditing, setIsEditing] = useState(false);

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
      : allItems.filter((name) => name.includes(search)).slice(0, 8);

  function pickItem(item: string) {
    // include a duplicate rule when time permits
    onUpdate({ heldItem: item });
    setQuery("");
    setIsEditing(false);
  }

  return (
    <div>
      <h3>Held Item:</h3>
      <button onClick={() => setIsEditing(true)}>
        {member.heldItem ?? "Pick an item"}
      </button>
      {isEditing && (
        <input
          value={query}
          onChange={(e) => handleType(e.target.value)}
          placeholder="Search items..."
        />
      )}
      {itemMatches.map((item) => (
        <div key={item}>
          <button onClick={() => pickItem(item)}>{item}</button>
        </div>
      ))}
    </div>
  );
}

export default HeldItem;
