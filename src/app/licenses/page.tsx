import { licenses } from '@/lib/content/licenses';
import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

export const metadata = legalMetadata(licenses);

export default function LicensesPage() {
  return <LegalPage content={licenses} />;
}
