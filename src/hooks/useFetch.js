import { useEffect, useState } from 'react';

// API se data lata hai aur loading / error / retry handle karta hai
export default function useFetch(url) {
  const [result, setResult] = useState({ key: null, data: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const key = `${url}|${attempt}`; // har request ki pehchan

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch(url, { signal: controller.signal });
        // fetch 404/500 par khud error nahi deta, is liye check zaroori hai
        if (!res.ok) throw new Error(`Request failed (status ${res.status})`);
        const data = await res.json();
        setResult({ key, data, error: null });
      } catch (err) {
        if (err.name !== 'AbortError') {
          setResult({ key, data: null, error: err.message });
        }
      }
    }

    load();
    // Page chhorne par ya url badalne par purani request cancel
    return () => controller.abort();
  }, [url, key]);

  // Jab tak current request ka jawab na aaye, loading
  const loading = result.key !== key;

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    retry: () => setAttempt((a) => a + 1),
  };
}
