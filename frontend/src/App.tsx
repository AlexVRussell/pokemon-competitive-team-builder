import { useState } from "react";
import { useTeam } from "./teamSelector";
import CustomizePanel from "./components/CustomizePanel";
import { fetchPokemon } from "./api/pokemon";
import { useSearch } from "./hooks/useSearch";

function App() {
  const {
    query: pokemonSearchQuery,
    setQuery: setPokemonSearchQuery,
    isLoading,
    error,
    handleSearch,
    results: searchResults,
  } = useSearch(fetchPokemon);
  const [selectedPokemonName, setSelectedPokemonName] = useState<string | null>(
    null,
  );
  const { team, addToTeam, removeFromTeam, updatePokemonCustomization } =
    useTeam();
  const [addError, setAddError] = useState("");

  const selectedPokemon = team.find(
    (member) => member.species.name === selectedPokemonName,
  );
  return (
    <div>
      <h1>MetaDex - Your personal Competitive Pokemon ChatBot Coach</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={pokemonSearchQuery}
          onChange={(e) => setPokemonSearchQuery(e.target.value)}
          placeholder="Search for a Pokemon..."
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {searchResults.map((poke) => (
        <div key={poke.name}>
          <p>{poke.name}</p>
          <button
            onClick={() => {
              const result = addToTeam(poke);
              setAddError(result.ok ? "" : result.reason);
            }}
          >
            Add to Team
          </button>
        </div>
      ))}

      {addError && <p style={{ color: "red" }}>{addError}</p>}

      <h2>Your Team</h2>
      {team.map((poke) => (
        <div key={poke.species.name}>
          <div
            onClick={() => setSelectedPokemonName(poke.species.name)}
            style={{
              cursor: "pointer",
              border: "1px solid #ccc",
              width: "25%",
              padding: "10px",
              backgroundColor:
                selectedPokemonName === poke.species.name ? "#ccc" : "white",
            }}
          >
            <p>{poke.species.name}</p>
            <p>{poke.species.types.map((t) => t.type.name).join(", ")}</p>
          </div>
          <button onClick={() => removeFromTeam(poke)}>Remove</button>
        </div>
      ))}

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
