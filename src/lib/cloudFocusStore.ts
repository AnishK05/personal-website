import { readFile, writeFile } from 'fs/promises';
import path from 'path';
import {
  DEFAULT_CLOUD_FOCUS,
  cloudFocusLabel,
  isCloudFocus,
  type CloudFocus,
} from '@/lib/cloudFocus';

const FOCUS_PATH = path.join(process.cwd(), 'data', 'cloud-focus.json');
const CACHE_KEY = 'anishkalra-site-cloud-focus';
const CACHE_TTL_SECONDS = 60 * 60 * 24 * 365;

export type FocusSave = {
  focus: CloudFocus;
  /** True when a later deploy, or this server's disk, will still have this choice. */
  durable: boolean;
  message: string;
};

async function readFileFocus(): Promise<CloudFocus> {
  try {
    const raw = await readFile(FOCUS_PATH, 'utf8');
    const parsed = JSON.parse(raw) as { focus?: unknown };
    if (isCloudFocus(parsed.focus)) return parsed.focus;
  } catch {
    // Missing or unreadable file falls through to the default.
  }
  return DEFAULT_CLOUD_FOCUS;
}

async function writeFileFocus(focus: CloudFocus): Promise<boolean> {
  try {
    await writeFile(FOCUS_PATH, `${JSON.stringify({ focus }, null, 2)}\n`, 'utf8');
    const saved = await readFileFocus();
    return saved === focus;
  } catch {
    return false;
  }
}

async function readCachedFocus(): Promise<CloudFocus | null> {
  if (!process.env.VERCEL) return null;
  try {
    const { getCache } = await import('@vercel/functions');
    const value = await getCache().get(CACHE_KEY);
    return isCloudFocus(value) ? value : null;
  } catch (error) {
    console.error('Cloud focus cache read failed:', error);
    return null;
  }
}

async function writeCachedFocus(focus: CloudFocus): Promise<boolean> {
  if (!process.env.VERCEL) return false;
  try {
    const { getCache } = await import('@vercel/functions');
    await getCache().set(CACHE_KEY, focus, {
      ttl: CACHE_TTL_SECONDS,
      name: 'site-cloud-focus',
    });
    return true;
  } catch (error) {
    console.error('Cloud focus cache write failed:', error);
    return false;
  }
}

/**
 * Updates data/cloud-focus.json on main so the next Vercel deploy keeps the
 * choice even if the runtime cache is cleared. No-op without
 * CLOUD_FOCUS_GITHUB_TOKEN.
 */
async function writeGithubFocus(focus: CloudFocus): Promise<boolean> {
  const token = process.env.CLOUD_FOCUS_GITHUB_TOKEN;
  if (!token) return false;

  const api = 'https://api.github.com/repos/AnishK05/personal-website/contents/data/cloud-focus.json';
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  try {
    const current = await fetch(`${api}?ref=main`, { headers, cache: 'no-store' });
    if (!current.ok) return false;
    const meta = (await current.json()) as { sha?: string };
    if (!meta.sha) return false;

    const content = Buffer.from(`${JSON.stringify({ focus }, null, 2)}\n`).toString('base64');
    const put = await fetch(api, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: `Set site focus to ${focus}`,
        content,
        sha: meta.sha,
        branch: 'main',
      }),
    });
    return put.ok;
  } catch (error) {
    console.error('Cloud focus GitHub write failed:', error);
    return false;
  }
}

export async function getCloudFocus(): Promise<CloudFocus> {
  const cached = await readCachedFocus();
  if (cached) return cached;
  return readFileFocus();
}

export async function setCloudFocus(focus: CloudFocus): Promise<FocusSave> {
  const [file, cache, github] = await Promise.all([
    writeFileFocus(focus),
    writeCachedFocus(focus),
    writeGithubFocus(focus),
  ]);

  const fileFocus = await readFileFocus();
  const durable = file || github || fileFocus === focus;
  const saved = file || cache || github || fileFocus === focus;
  const label = cloudFocusLabel(focus);

  if (!saved) {
    return {
      focus,
      durable: false,
      message: `Couldn't save the ${label} switch.`,
    };
  }

  if (!durable) {
    return {
      focus,
      durable: false,
      message: `Visitors now see the ${label} version. If the host clears its cache, the site falls back to Google.`,
    };
  }

  return {
    focus,
    durable: true,
    message: `Visitors now see the ${label} version.`,
  };
}
