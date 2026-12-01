import { changelog } from '@/lib/content/changelog';
import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

export const metadata = legalMetadata(changelog);

export default function ChangelogPage() {
  return <LegalPage content={changelog} />;
}
