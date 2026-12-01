import { privacyPolicy } from '@/lib/content/privacy-policy';
import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

export const metadata = legalMetadata(privacyPolicy);

export default function PrivacyPolicyPage() {
  return <LegalPage content={privacyPolicy} />;
}
