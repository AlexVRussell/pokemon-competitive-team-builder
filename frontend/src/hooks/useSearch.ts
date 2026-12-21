import { useState } from "react";

export function useSearch<T>(fetcher: (name: string) => Promise<T>) {
  const [results, setResults] = useState<T[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const pokemonName = query.trim().toLowerCase();
    // if search is "". dont bother calling the api
    if (!pokemonName) {
      return;
    }

    setIsLoading(true);
    setError("");

    fetcher(pokemonName)
      .then((species) => {
        setResults([species]);
        setQuery("");
      })
      .catch(() => {
        setError("Could not find that Pokemon. Try again!");
        setResults([]);
      })
      .finally(() => setIsLoading(false));
  }

  return {
    results,
    setResults,
    query,
    setQuery,
    isLoading,
    setIsLoading,
    error,
    setError,
    handleSearch,
  };
}
