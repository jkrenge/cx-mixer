import yaml from 'js-yaml';
import raw from './rebrand.yaml?raw';

const parsed = yaml.load(raw) as any;

// A non-breaking hyphen keeps "e-commerce" on one line in page copy; meta keeps the plain hyphen for search snippets.
const nb = (v: any): any =>
  typeof v === 'string' ? v.replace(/\b(e)-(commerce)/gi, '$1‑$2')
  : Array.isArray(v) ? v.map(nb)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nb(x)]))
  : v;

// Parsed once; every component imports this instead of re-reading the YAML.
export const site = { ...nb(parsed), meta: parsed.meta };
