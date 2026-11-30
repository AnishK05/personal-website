import type { CloudFocus } from '@/lib/cloudFocus';

/**
 * Keeps the aws block or the gcp block from each pair in the chat document.
 *
 * [[focus:aws]]
 * ...aws copy...
 * [[focus:gcp]]
 * ...gcp copy...
 * [[/focus]]
 */
const FOCUS_PAIR =
  /\[\[focus:aws\]\]\n([\s\S]*?)\n\[\[focus:gcp\]\]\n([\s\S]*?)\n\[\[\/focus\]\]/g;

export function applyCloudFocus(document: string, focus: CloudFocus): string {
  return document
    .replace(FOCUS_PAIR, (_, aws: string, gcp: string) =>
      focus === 'aws' ? aws.trim() : gcp.trim()
    )
    .replace(/\n{3,}/g, '\n\n');
}
