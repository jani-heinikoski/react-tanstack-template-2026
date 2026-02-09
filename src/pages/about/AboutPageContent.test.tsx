import { render, screen } from '@testing-library/react';
import { AboutPageContent } from './AboutPageContent.tsx';

describe('AboutPageContent', () => {
  it('Should render about content', () => {
    render(<AboutPageContent />);
    expect(screen.getByText('about content')).toBeInTheDocument();
  });
});
