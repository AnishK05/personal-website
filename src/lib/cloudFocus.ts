export const CLOUD_FOCUSES = ['gcp', 'aws'] as const;

export type CloudFocus = (typeof CLOUD_FOCUSES)[number];

/** What visitors see before anyone flips the private-page switch. */
export const DEFAULT_CLOUD_FOCUS: CloudFocus = 'gcp';

export function isCloudFocus(value: unknown): value is CloudFocus {
  return value === 'gcp' || value === 'aws';
}

export function cloudFocusLabel(focus: CloudFocus): string {
  return focus === 'gcp' ? 'Google' : 'AWS';
}
