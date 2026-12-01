import { instructions } from '@/lib/content/instructions';
import { LegalPage, legalMetadata } from '@/components/legal/LegalPage';

export const metadata = legalMetadata(instructions);

export default function InstructionsPage() {
  return <LegalPage content={instructions} />;
}
