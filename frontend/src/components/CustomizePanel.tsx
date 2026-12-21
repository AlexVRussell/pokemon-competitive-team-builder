import Draggable from "react-draggable";
import { useRef } from "react";
import type { TeamMember } from "../types/pokemon";
import MovePicker from "./MovePicker";

interface CustomizePanelProps {
  member: TeamMember;
  onUpdate: (updates: Partial<TeamMember>) => void;
  onClose: () => void;
}

function CustomizePanel({ member, onUpdate, onClose }: CustomizePanelProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  return (
    <Draggable nodeRef={nodeRef} cancel="input">
      <div
        ref={nodeRef}
        style={{
          height: "50%",
          width: "250px",
          position: "fixed",
          right: 0,
          top: "25%",
          padding: "16px",
          borderRadius: "8px 0 0 8px",
          border: "3px solid black",
        }}
      >
        <h2>{member.species.name}</h2>
        <h3>Abilities</h3>
        {member.species.abilities.map((ab) => (
          <div key={ab.ability.name}>
            <button
              onClick={() => onUpdate({ selectedAbility: ab.ability.name })}
            >
              {ab.ability.name}{" "}
              {member.selectedAbility === ab.ability.name && "(Selected)"}
            </button>
          </div>
        ))}
        <MovePicker
          key={member.species.name}
          member={member}
          onUpdate={onUpdate}
        />
        <button onClick={onClose}>Close</button>
      </div>
    </Draggable>
  );
}

export default CustomizePanel;
