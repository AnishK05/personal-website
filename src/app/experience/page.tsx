import ExperienceBrowser from '@/app/experience/ExperienceBrowser';
import { getCloudFocus } from '@/lib/cloudFocusStore';

export const dynamic = 'force-dynamic';

export default async function ExperiencePage() {
  const focus = await getCloudFocus();
  return <ExperienceBrowser focus={focus} />;
}
