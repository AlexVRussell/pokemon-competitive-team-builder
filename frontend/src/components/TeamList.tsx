import type { TeamMember } from "../types/pokemon";

interface TeamListProps {
  team: TeamMember[];
  selectedName: string | null;
  onSelect: (name: string) => void;
  onRemove: (member: TeamMember) => void;
}

function TeamList({ team, selectedName, onSelect, onRemove }: TeamListProps) {
  return (
    <div>
      <h2>Your Team</h2>
      {team.map((member) => (
        <div key={member.species.name}>
          <div
            onClick={() => onSelect(member.species.name)}
            style={{
              cursor: "pointer",
              border: "1px solid #ccc",
              width: "25%",
              padding: "10px",
              backgroundColor:
                selectedName === member.species.name ? "#ccc" : "white",
            }}
          >
            <p>{member.species.name}</p>
            <p>{member.species.types.map((t) => t.type.name).join(", ")}</p>
          </div>
          <button onClick={() => onRemove(member)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default TeamList;
