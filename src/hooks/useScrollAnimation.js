import { useEffect, useRef, useState, createContext, useContext, useCallback, createElement } from 'react';

const ObserverContext = createContext(null);

export function ScrollAnimationProvider({ children }) {
  const callbacksRef = useRef(new Map());
  const observerRef  = useRef(null);

  const observe = useCallback((el, cb) => {
    if (!el) return;
    callbacksRef.current.set(el, cb);
    observerRef.current?.observe(el);
  }, []);

  const unobserve = useCallback((el) => {
    if (!el) return;
    callbacksRef.current.delete(el);
    observerRef.current?.unobserve(el);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const cb = callbacksRef.current.get(entry.target);
            if (cb) {
              cb();
              observerRef.current?.unobserve(entry.target);
              callbacksRef.current.delete(entry.target);
            }
          }
        });
      },
      { threshold: 0.15 }
    );
    return () => observerRef.current?.disconnect();
  }, []);

  // .js file mein JSX nahi chalta — createElement use karo
  return createElement(
    ObserverContext.Provider,
    { value: { observe, unobserve } },
    children
  );
}

export function useScrollAnimation() {
  const ctx = useContext(ObserverContext);
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!ctx) {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
        { threshold: 0.15 }
      );
      obs.observe(el);
      return () => obs.disconnect();
    }

    ctx.observe(el, () => setVisible(true));
    return () => ctx.unobserve(el);
  }, [ctx]);

  return { ref, visible };
}