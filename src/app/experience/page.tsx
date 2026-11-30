import ExperienceBrowser from '@/app/experience/ExperienceBrowser';
import { getCloudFocus } from '@/lib/cloudFocus';

export const dynamic = 'force-dynamic';

export default async function ExperiencePage() {
  const focus = getCloudFocus();
  return <ExperienceBrowser focus={focus} />;
}
