import { renderHook } from '@testing-library/react';
import { useFooBar } from './useFooBar';

describe('useFooBar', () => {
  it('Should return null foo and null bar', () => {
    const { result } = renderHook(() => useFooBar());
    expect(result.current.foo).toBe(null);
    expect(result.current.bar).toBe(null);
  });
});
