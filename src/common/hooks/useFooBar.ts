import { useState } from 'react';

export function useFooBar() {
  const [foo, setFoo] = useState<null | 'foo'>(null);
  const [bar, setBar] = useState<null | 'bar'>(null);

  return {
    bar,
    foo,
    setBar,
    setFoo,
  };
}
