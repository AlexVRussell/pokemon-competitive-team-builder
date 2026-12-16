import type {ApiPokemon, PokemonSpecies, StatName} from "../types/pokemon";

export function fetchPokemon(pokemonName: string): Promise<PokemonSpecies> {
    return fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        .then(response => {
            if (!response.ok) throw new Error("Pokemon not found")
            return response.json()
        })
        .then((data: ApiPokemon) => {
            return {
                id: data.id,
                name: data.name,
                types: data.types,
                abilities: data.abilities,
                baseStats: Object.fromEntries(data.stats.map((s) => [s.stat.name, s.base_stat])
                ) as Record<StatName, number>,
                learnableMoves: data.moves.map((m) => m.move.name)
            }
        })
}