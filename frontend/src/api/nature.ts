import type { ApiNature } from "../types/pokemon";

export async function fetchNatures(): Promise<string[]> {
  return fetch("https://pokeapi.co/api/v2/nature?limit=25")
    .then((response) => {
      if (!response.ok) throw new Error("Nature not found");
      return response.json();
    })
    .then((data: ApiNature) => {
      return data.results.map((i) => i.name);
    });
}
