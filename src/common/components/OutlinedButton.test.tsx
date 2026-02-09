import { render, screen } from '@testing-library/react';
import { OutlinedButton } from './OutlinedButton';

describe('OutlinedButton', () => {
  it('Should render a visible button', () => {
    render(<OutlinedButton>Hello</OutlinedButton>);

    const button = screen.getByRole<HTMLButtonElement>('button');

    expect(button).toBeVisible();
    expect(button).toBe(screen.getByText('Hello'));
  });
});
