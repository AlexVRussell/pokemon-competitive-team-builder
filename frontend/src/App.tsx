import { useState } from "react"
import type { Pokemon } from "./types/pokemon"
import { useTeam } from "./teamSelector"
import * as React from "react";

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<Pokemon[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [selectedPokemonName, setSelectedPokemonName] = useState<string | null>(null)
  const { team, addToTeam, removeFromTeam, updatePokemonCustomization } = useTeam()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!searchQuery.trim()) return

    setIsLoading(true)
    setError("")

    fetch(`https://pokeapi.co/api/v2/pokemon/${searchQuery.toLowerCase()}`)
      .then(response => {
        if (!response.ok) throw new Error("Pokemon not found")
        return response.json()
      })
      .then(data => {
        setSearchResults([{
          name: data.name, url: data.url, types: data.types || [], abilities: data.abilities || [],
          selectedAbility: "",
          heldItem: null,
          nature: "",
          moves: []
        }])
        setSearchQuery("")
      })
      .catch(() => {
        setError("Could not find that Pokemon. Try again!")
        setSearchResults([])
      })
      .finally(() => setIsLoading(false))
  }

  const selectedPokemon = team.find(p => p.name === selectedPokemonName)

  return (
    <div>
      <h1>MetaDex - Your personal Competitive Pokemon ChatBot Coach</h1>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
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
          <button onClick={() => addToTeam(poke)}>Add to Team</button>
        </div>
      ))}

      <h2>Your Team</h2>
      {team.map((poke) => (
        <div key={poke.name}>
          <div
            onClick={() => setSelectedPokemonName(poke.name)}
            style={{ cursor: "pointer", border: "1px solid #ccc", width: "25%", padding: "10px", backgroundColor: selectedPokemonName === poke.name ? "#ccc" : "white" }}
          >
            <p>{poke.name}</p>
            <p>{poke.types.map(t => t.type.name).join(", ")}</p>
          </div>
          <button onClick={() => removeFromTeam(poke)}>Remove</button>
        </div>
      ))}

      {selectedPokemon && (
        <div>
          <h2>Customize</h2>
          <h3>{selectedPokemon.name}</h3>
          <div>
            <label> Abilities </label>
            {selectedPokemon.abilities.map((ab) => (
              <div key={ab.ability.name}>
                <button className="text-button" onClick={() => updatePokemonCustomization(selectedPokemon.name, { selectedAbility: ab.ability.name })}>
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
