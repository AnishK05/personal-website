import ProjectsBrowser from '@/app/projects/ProjectsBrowser';
import { getCloudFocus } from '@/lib/cloudFocus';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const focus = getCloudFocus();
  return <ProjectsBrowser focus={focus} />;
}
