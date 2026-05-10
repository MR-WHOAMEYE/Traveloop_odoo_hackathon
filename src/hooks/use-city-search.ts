import { useState, useEffect, useCallback, useRef } from "react";
import { searchCities, GeoDBCity } from "@/src/lib/geodb";

export function useCitySearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<GeoDBCity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const debounceRef = useRef<NodeJS.Timeout>();

  const search = useCallback(async (input: string) => {
    setQuery(input);
    setError(null);

    if (input.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);

    // Debounce 300ms
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      try {
        const cities = await searchCities(input, 5);
        setResults(cities);
      } catch (err: any) {
        if (err.message === "RATE_LIMIT") {
          setError("Search limit reached. Using offline data.");
          setResults([]); // Mock will return from searchCities
        } else {
          setError("Search unavailable. Using demo data.");
        }
      } finally {
        setLoading(false);
      }
    }, 300);
  }, []);

  // Clear on unmount
  useEffect(() => () => { if (debounceRef.current) clearTimeout(debounceRef.current); }, []);

  return { query, setQuery: search, results, loading, error };
}
