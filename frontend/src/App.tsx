import { useState } from "react";
import type { TeamMember } from "./types/pokemon";
import { useTeam } from "./teamSelector";
import CustomizePanel from "./components/CustomizePanel";
import PokemonSearch from "./components/PokemonSearch";
import TeamList from "./components/TeamList";

function App() {
  const { team, addToTeam, removeFromTeam, updatePokemonCustomization } =
    useTeam();
  const [selectedPokemonName, setSelectedPokemonName] = useState<string | null>(
    null,
  );

  const selectedPokemon = team.find(
    (member) => member.species.name === selectedPokemonName,
  );

  function handleRemove(member: TeamMember) {
    removeFromTeam(member);
    // otherwise the panel reopens by itself if this pokemon is added back
    if (member.species.name === selectedPokemonName) {
      setSelectedPokemonName(null);
    }
  }

  return (
    <div>
      <h1>MetaDex</h1>
      <PokemonSearch onAdd={addToTeam} />
      <TeamList
        team={team}
        selectedName={selectedPokemonName}
        onSelect={setSelectedPokemonName}
        onRemove={handleRemove}
      />
      {selectedPokemon && (
        <CustomizePanel
          member={selectedPokemon}
          onUpdate={(updates) =>
            updatePokemonCustomization(selectedPokemon.species.name, updates)
          }
          onClose={() => setSelectedPokemonName(null)}
        />
      )}
    </div>
  );
}

export default App;
