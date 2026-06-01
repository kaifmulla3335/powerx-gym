import { useEffect, useRef, useState } from 'react';

function parseValue(val) {
  const match = val.match(/^([^\d]*)(\d+(?:\.\d+)?)([^\d]*)$/);
  if (!match) return { number: null, prefix: '', suffix: val };
  return { number: parseFloat(match[2]), prefix: match[1], suffix: match[3] };
}

export function useCountUp(target, { duration = 1800, start = false } = {}) {
  const { number, prefix, suffix } = parseValue(String(target));
  const [count, setCount] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (!start || number === null) return;
    const startTime = performance.now();
    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * number));
      if (progress < 1) raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [start, number, duration]);

  if (number === null) return target;
  return `${prefix}${count}${suffix}`;
}