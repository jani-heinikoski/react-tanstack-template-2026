import { render, screen } from '@testing-library/react';
import { IndexPageContent } from './IndexPageContent.tsx';

describe('IndexPageContent', () => {
  it('Should render index content', () => {
    render(<IndexPageContent />);
    expect(screen.getByText('index content')).toBeInTheDocument();
  });
});
