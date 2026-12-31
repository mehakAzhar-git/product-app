import { useEffect, useState } from 'react';

// value tab hi update hoti hai jab user `delay` ms tak type karna band kare
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    // Cleanup: value dobara badli to purana timer cancel
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
