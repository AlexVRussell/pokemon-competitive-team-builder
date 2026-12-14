import { useState, useEffect } from "react"
import type {PokemonSpecies, TeamMember} from "./types/pokemon"

const STORAGE_KEY = "pokemon-team-v2"

function loadTeam(): TeamMember[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (e) {
    console.error("Failed to load team", e)
    return []
  }
}

export function useTeam() {
  const [team, setTeam] = useState<TeamMember[]>(loadTeam)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(team))
  }, [team])

  function addToTeam(species: PokemonSpecies) {
    if (team.length >= 6 ) {
      throw new Error('Team is already at max capacity.')
    }
    if (team.some(member => member.species.name === species.name)) {
      throw new Error('Pokemon already exists in this team.')
    }
    const newPokemon: TeamMember = {
      species,
      selectedAbility: species.abilities?.[0]?.ability?.name || "",
      heldItem: null,
      nature: "hardy",
      moves: [],
    }
    setTeam(prev => [...prev, newPokemon])
  }

  function removeFromTeam(poke: TeamMember) {
    setTeam(prev => prev.filter(member => member.species.name !== poke.species.name))
  }

  /**
   * We can use this to update any custom changes to a Pokemon in the team.
   * We use Partial<TeamMember> to allow only specifying the properties to update.
   *
   * @param pokemonName
   * @param updates
   */
  function updatePokemonCustomization(pokemonName: string, updates: Partial<TeamMember>) {
    setTeam(prev =>
        prev.map(member =>
            member.species.name === pokemonName ? { ...member, ...updates } : member
        )
    )
  }

  return { team, addToTeam, removeFromTeam, updatePokemonCustomization }
}
