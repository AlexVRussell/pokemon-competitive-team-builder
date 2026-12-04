import { useState, useEffect } from "react"
import type { Pokemon } from "./types/pokemon"

const STORAGE_KEY = "pokemon-team"

export function useTeam() {
  const [team, setTeam] = useState<Pokemon[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsedTeam = JSON.parse(saved)
        setTeam(parsedTeam)
      } catch (error) {
        console.error("Failed to parse saved team:", error)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever team changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(team))
    }
  }, [team, isLoaded])

  function addToTeam(poke: Pokemon) {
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
