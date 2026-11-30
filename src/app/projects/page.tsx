import ProjectsBrowser from '@/app/projects/ProjectsBrowser';
import { getCloudFocus } from '@/lib/cloudFocusStore';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const focus = await getCloudFocus();
  return <ProjectsBrowser focus={focus} />;
}
