import { useState } from "react"
import type { PokemonSpecies } from "./types/pokemon"
import { useTeam } from "./teamSelector"
import * as React from "react";
import MovesetBar from "./components/MovesetBar";
import { fetchPokemon } from "./api/pokemon";

function App() {
  const [pokemonSearchQuery, setPokemonSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<PokemonSpecies[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedPokemonName, setSelectedPokemonName] = useState<string | null>(null)
  const { team, addToTeam, removeFromTeam, updatePokemonCustomization } = useTeam()
  const [addError, setAddError] = useState("")

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const pokemonName = pokemonSearchQuery.trim().toLowerCase()
    // if search is "". dont bother calling the api
    if (!pokemonName) {
      return
    }

    setIsLoading(true)
    setError("")

    fetchPokemon(pokemonName)
        .then(species => {
          setSearchResults([species])
          setPokemonSearchQuery("")
        })
        .catch(() => {
        setError("Could not find that Pokemon. Try again!")
        setSearchResults([])
        })
        .finally(() => setIsLoading(false))
  }

  const selectedPokemon = team.find(member => member.species.name === selectedPokemonName)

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
          <button onClick={() => {
            const result = addToTeam(poke)
            setAddError(result.ok ? "" : result.reason)
          }}>Add to Team</button>
        </div>
      ))}

      {addError && <p style={{ color: "red" }}>{addError}</p>}

      <h2>Your Team</h2>
      {team.map((poke) => (
        <div key={poke.species.name}>
          <div
            onClick={() => setSelectedPokemonName(poke.species.name)}
            style={{ cursor: "pointer", border: "1px solid #ccc", width: "25%", padding: "10px", backgroundColor: selectedPokemonName === poke.species.name ? "#ccc" : "white" }}
          >
            <p>{poke.species.name}</p>
            <p>{poke.species.types.map(t => t.type.name).join(", ")}</p>
          </div>
          <button onClick={() => removeFromTeam(poke)}>Remove</button>
        </div>
      ))}

      {selectedPokemon && (
        <div>
          <MovesetBar />
          <h2>Customize</h2>
          <h3>{selectedPokemon.species.name}</h3>
          <div>
            <label> Abilities </label>
            {selectedPokemon.species.abilities.map((ab) => (
              <div key={ab.ability.name}>
                <button className="text-button" onClick={() => updatePokemonCustomization(selectedPokemon.species.name, { selectedAbility: ab.ability.name })}>
                  {ab.ability.name} {selectedPokemon.selectedAbility === ab.ability.name && "(Selected)"}
                </button>
              </div>
            ))}
          </div>
          <button onClick={() => setSelectedPokemonName(null)}>Close</button>
        </div>
      )}
    </div>
  )
}

export default App
