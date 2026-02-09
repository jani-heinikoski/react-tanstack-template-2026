import { createFileRoute } from '@tanstack/react-router';
import { IndexPageContent } from '../pages/index/IndexPageContent.tsx';

export const Route = createFileRoute('/')({
  component: IndexPageContent,
});
