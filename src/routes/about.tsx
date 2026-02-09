import { createFileRoute } from '@tanstack/react-router';
import { AboutPageContent } from '../pages/about/AboutPageContent.tsx';

export const Route = createFileRoute('/about')({
  component: AboutPageContent,
});
