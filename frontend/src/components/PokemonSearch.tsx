import { useState } from "react";
import type { PokemonSpecies } from "../types/pokemon";
import type { RuleCheck } from "../rules/rules";
import { fetchPokemon } from "../api/pokemon";
import { useSearch } from "../hooks/useSearch";

interface PokemonSearchProps {
  onAdd: (species: PokemonSpecies) => RuleCheck;
}

function PokemonSearch({ onAdd }: PokemonSearchProps) {
  const { query, setQuery, isLoading, error, handleSearch, results } =
    useSearch(fetchPokemon);
  const [addError, setAddError] = useState("");

  function handleAdd(species: PokemonSpecies) {
    const result = onAdd(species);
    setAddError(result.ok ? "" : result.reason);
  }

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a Pokemon..."
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {results.map((species) => (
        <div key={species.name}>
          <p>{species.name}</p>
          <button onClick={() => handleAdd(species)}>Add to Team</button>
        </div>
      ))}

      {addError && <p style={{ color: "red" }}>{addError}</p>}
    </div>
  );
}

export default PokemonSearch;
