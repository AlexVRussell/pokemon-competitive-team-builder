import type { ApiItemList } from "../types/pokemon";

export async function fetchItems(): Promise<string[]> {
  return fetch(`https://pokeapi.co/api/v2/item?limit=2223`)
    .then((response) => {
      if (!response.ok) throw new Error("Item not found");
      return response.json();
    })
    .then((data: ApiItemList) => {
      return data.results.map((i) => i.name);
    });
}
