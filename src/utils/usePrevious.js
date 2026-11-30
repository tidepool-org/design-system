import { useRef, useEffect } from 'react';

// c.f. https://usehooks.com/usePrevious/
export const usePrevious = value => {
  const ref = useRef();

  useEffect(() => {
    ref.current = value;
  }, [value]);

  return ref.current;
};
