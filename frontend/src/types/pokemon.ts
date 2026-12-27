export type StatName =
  "hp" | "attack" | "defense" | "special-attack" | "special-defense" | "speed";

export interface PokemonSpecies {
  id: number;
  name: string;
  types: Array<{ slot: number; type: { name: string; url: string } }>;
  abilities: Array<{ ability: { name: string; url: string } }>;
  baseStats: Record<StatName, number>;
  learnableMoves: string[];
}

export interface TeamMember {
  species: PokemonSpecies;
  selectedAbility: string;
  heldItem: string | null;
  nature: string;
  moves: (string | null)[];
}

export interface ApiPokemon {
  id: number;
  name: string;
  types: Array<{ slot: number; type: { name: string; url: string } }>;
  abilities: Array<{ ability: { name: string; url: string } }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
  moves: Array<{ move: { name: string } }>;
}

export interface ApiItemList {
  count: number;
  results: Array<{ name: string; url: string }>;
}

export interface ApiItem {
  id: number;
  name: string;
  attributes: Array<{ name: string; url: string }>;
}
