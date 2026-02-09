import { exampleFooBar } from './exampleFooBar.ts';

describe('exampleFooBar', () => {
  it('Should return FooBar', () => {
    expect(exampleFooBar()).toBe('FooBar');
  });
});
