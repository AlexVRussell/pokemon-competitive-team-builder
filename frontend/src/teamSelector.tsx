import { useState, useEffect } from "react"
import type { Pokemon } from "./types/pokemon"

const STORAGE_KEY = "pokemon-team"

function loadTeam(): Pokemon[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (e) {
    console.error("Failed to load team", e)
    return []
  }
}

export function useTeam() {
  const [team, setTeam] = useState<Pokemon[]>(loadTeam)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(team))
  }, [team])

  function addToTeam(poke: Pokemon) {
    if (team.length >= 6 ) {
      throw new Error('Team is already at max capacity.')
    }
    if (team.some(member => member.name === poke.name)) {
      throw new Error('Pokemon already exists in this team.')
    }
    const newPokemon: Pokemon = {
      ...poke,
      selectedAbility: poke.abilities?.[0]?.ability?.name || "",
      heldItem: null,
      nature: "hardy",
      moves: [],
    }
    setTeam(prev => [...prev, newPokemon])
  }

  function removeFromTeam(poke: Pokemon) {
    setTeam(prev => prev.filter(member => member.name !== poke.name))
  }

  /**
   * We can use this to update any custom changes to a Pokemon in the team.
   * We use Partial<Pokemon> to allow only specifying the properties to update.
   *
   * @param pokemonName
   * @param updates
   */
  function updatePokemonCustomization(pokemonName: string, updates: Partial<Pokemon>) {
    setTeam(prev =>
        prev.map(member =>
            member.name === pokemonName ? { ...member, ...updates } : member
        )
    )
  }

  return { team, addToTeam, removeFromTeam, updatePokemonCustomization }
}
