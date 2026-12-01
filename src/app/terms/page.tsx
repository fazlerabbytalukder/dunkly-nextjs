import { terms } from '@/lib/content/terms';
import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

export const metadata = legalMetadata(terms);

export default function TermsPage() {
  return <LegalPage content={terms} />;
}
