export const CLOUD_FOCUSES = ['gcp', 'aws'] as const;

export type CloudFocus = (typeof CLOUD_FOCUSES)[number];

/** What visitors see when CLOUD_FOCUS is unset. */
export const DEFAULT_CLOUD_FOCUS: CloudFocus = 'gcp';

export function isCloudFocus(value: unknown): value is CloudFocus {
  return value === 'gcp' || value === 'aws';
}

/** Visitors see Google unless CLOUD_FOCUS is set to "aws". */
export function getCloudFocus(): CloudFocus {
  const raw = process.env.CLOUD_FOCUS?.trim().toLowerCase();
  return isCloudFocus(raw) ? raw : DEFAULT_CLOUD_FOCUS;
}
