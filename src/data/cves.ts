export type Severity = 'Critical' | 'High' | 'Moderate' | 'Low';
export const categories = ['GitHub Advisory', 'IoT', 'WordPress', 'Bug Bounty'] as const;
type Category = typeof categories[number];
export const researchPageSize = 8;

export type CveRecord = {
  category?: Category;
  cve: string;
  program: string;
  severity: Severity;
  score?: number;
  writeup: string;
  advisoryUrl?: string;
};

// Ordered oldest to newest: a smaller CVE number was assigned earlier.
export const cveRecords: CveRecord[] = [
  { cve: 'CVE-2026-61663', program: 'django-cms', severity: 'Moderate', score: 4.3, writeup: 'cve-2026-61663-django-cms' },
  { cve: 'CVE-2026-61726', program: 'TandoorRecipes/recipes', severity: 'High', score: 8.1, writeup: 'cve-2026-61726-tandoor-recipes' },
  { cve: 'CVE-2026-94612', program: 'goauthentik/authentik', severity: 'High', score: 7.4, writeup: 'cve-2026-94612-authentik-saml-audience' },
  { cve: 'CVE-2026-103267', program: 'TryGhost/Ghost', severity: 'Moderate', score: 4.3, writeup: 'cve-2026-103267-ghost-staff-invite-email', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-xcgh-2828-cvmx' },
  { cve: 'CVE-2026-103283', program: 'TryGhost/Ghost', severity: 'High', score: 8.1, writeup: 'cve-2026-103283-ghost-session-2fa-bypass', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-q55r-w7fh-rmh6' },
  { cve: 'CVE-2026-103284', program: 'TryGhost/Ghost', severity: 'Moderate', score: 4.3, writeup: 'cve-2026-103284-ghost-feedback-disclosure', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-vm82-r49m-224q' },
  { cve: 'CVE-2026-105679', program: 'TryGhost/Ghost', severity: 'High', score: 7.3, writeup: 'cve-2026-105679-ghost-file-upload-xss' },
  { cve: 'CVE-2026-109307', program: 'craftcms', severity: 'Moderate', score: 4.7, writeup: 'cve-2026-109307-craftcms-2fa-returnurl-xss', advisoryUrl: 'https://github.com/craftcms/cms/security/advisories/GHSA-w5rh-mhxj-wr8r' },
  { cve: 'CVE-2026-130697', program: 'nocodb', severity: 'High', score: 7.1, writeup: 'cve-2026-130697-nocodb-invite-token-disclosure', advisoryUrl: 'https://github.com/nocodb/nocodb/security/advisories/GHSA-hm8p-622v-9c6j' },
  { cve: 'CVE-2026-135210', program: 'plane', severity: 'Moderate', score: 5.4, writeup: 'cve-2026-135210-plane-draft-authorization-bypass', advisoryUrl: 'https://github.com/makeplane/plane/security/advisories/GHSA-vfqm-7rh7-84hq' },
  { category: 'IoT', cve: 'CVE-2026-138670', program: 'TOTOLINK/X6000R', severity: 'Critical', score: 9.8, writeup: 'cve-2026-138670-totolink-x6000r-unauth-rce' },
  { cve: 'CVE-2026-145634', program: 'grokability/snipe-it', severity: 'Moderate', score: 5.4, writeup: 'cve-2026-145634-snipe-it-csv-injection', advisoryUrl: 'https://github.com/grokability/snipe-it/security/advisories/GHSA-r5q4-mrrm-f59q' },
  { category: 'IoT', cve: 'CVE-2026-156337', program: 'TOTOLINK/A950RG', severity: 'Critical', score: 9.1, writeup: 'cve-2026-156337-totolink-a950rg-wifi-repeater' },
  { category: 'IoT', cve: 'CVE-2026-156338', program: 'TOTOLINK/A950RG', severity: 'Critical', score: 9.1, writeup: 'cve-2026-156338-totolink-a950rg-port-forwarding' },
  { category: 'IoT', cve: 'CVE-2026-156339', program: 'TOTOLINK/A950RG', severity: 'Critical', score: 9.1, writeup: 'cve-2026-156339-totolink-a950rg-ipv6-lan' },
  { category: 'IoT', cve: 'CVE-2026-156340', program: 'TOTOLINK/A950RG', severity: 'Critical', score: 9.1, writeup: 'cve-2026-156340-totolink-a950rg-wds-peers' },
  { category: 'IoT', cve: 'CVE-2026-156347', program: 'TOTOLINK/A950RG', severity: 'Critical', score: 9.6, writeup: 'cve-2026-156347-totolink-a950rg-cloud-update' },
  { category: 'IoT', cve: 'CVE-2026-156348', program: 'TOTOLINK/A950RG', severity: 'Moderate', score: 4.9, writeup: 'cve-2026-156348-totolink-a950rg-wifi-acl' },
  { category: 'IoT', cve: 'CVE-2026-156349', program: 'TOTOLINK/A950RG', severity: 'Moderate', score: 4.9, writeup: 'cve-2026-156349-totolink-a950rg-ip-port-filter' },
  { category: 'IoT', cve: 'CVE-2026-156350', program: 'TOTOLINK/X6000R', severity: 'High', score: 7.3, writeup: 'cve-2026-156350-totolink-x6000r-crpc' },
  { category: 'IoT', cve: 'CVE-2026-156351', program: 'TOTOLINK/X6000R', severity: 'Moderate', score: 6.5, writeup: 'cve-2026-156351-totolink-x6000r-vpn-account' },
  { cve: 'Pending', program: 'Baserow', severity: 'High', score: 7.5, writeup: '', advisoryUrl: 'https://github.com/baserow/baserow/security/advisories/GHSA-r4rf-mcfj-8vm8' },
  { cve: 'Pending', program: 'nautobot', severity: 'Moderate', score: 4.3, writeup: '', advisoryUrl: 'https://github.com/nautobot/nautobot/security/advisories/GHSA-x69f-q4wj-vx72' },
  { cve: 'Pending', program: 'nautobot', severity: 'Moderate', score: 4.3, writeup: '', advisoryUrl: 'https://github.com/nautobot/nautobot/security/advisories/GHSA-m6h7-g92h-9p44' },
  { cve: 'Pending', program: 'django-cms', severity: 'Moderate', score: 4.3, writeup: '', advisoryUrl: 'https://github.com/django-cms/django-cms/security/advisories/GHSA-ppqv-h89f-6q9p' },
  { cve: 'Pending', program: 'OpenAEV-Platform/openaev', severity: 'High', score: 8.1, writeup: '', advisoryUrl: 'https://github.com/OpenAEV-Platform/openaev/security/advisories/GHSA-vvh4-p7p3-3p38' },
  { cve: 'Pending', program: 'OpenAEV-Platform/openaev', severity: 'High', score: 8.1, writeup: '', advisoryUrl: 'https://github.com/OpenAEV-Platform/openaev/security/advisories/GHSA-xhcc-mv5c-pch4' },
  { cve: 'Pending', program: 'OpenAEV-Platform/openaev', severity: 'High', score: 7.5, writeup: '', advisoryUrl: 'https://github.com/OpenAEV-Platform/openaev/security/advisories/GHSA-8vff-jf86-v9pp' },
  { cve: 'Pending', program: 'TandoorRecipes/recipes', severity: 'Moderate', score: 5.4, writeup: '', advisoryUrl: 'https://github.com/TandoorRecipes/recipes/security/advisories/GHSA-5p9v-743w-79h3#event-1213988' },
];

export const categoryOf = (record: CveRecord): Category => record.category ?? 'GitHub Advisory';

export const severityRank: Record<Severity, number> = { Low: 1, Moderate: 2, High: 3, Critical: 4 };

// Numeric suffix of a CVE id; pending disclosures remain after published CVEs.
export function cveNumber(cve: string): number {
  const match = cve.match(/-(\d+)$/);
  return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
}

// Assigned IDs always lead; changing their direction does not reverse pending risk order.
export function compareCves(a: Pick<CveRecord, 'cve' | 'severity' | 'score'>, b: Pick<CveRecord, 'cve' | 'severity' | 'score'>, ascending = true): number {
  const aAssigned = a.cve !== 'Pending';
  const bAssigned = b.cve !== 'Pending';
  if (aAssigned !== bAssigned) return aAssigned ? -1 : 1;
  if (aAssigned) return (cveNumber(a.cve) - cveNumber(b.cve)) * (ascending ? 1 : -1);
  return severityRank[b.severity] - severityRank[a.severity] || (b.score ?? 0) - (a.score ?? 0);
}
