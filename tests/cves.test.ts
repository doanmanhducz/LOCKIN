import { expect, it } from 'vitest';
import { cveRecords, cveNumber, severityRank, compareCves, type CveRecord } from '../src/data/cves';

it('keeps CVE records ordered oldest to newest by CVE number', () => {
  const numbers = cveRecords.map((record) => cveNumber(record.cve));
  expect([...numbers].sort((a, b) => a - b)).toEqual(numbers);
});

it('keeps published and pending records with valid severity scores', () => {
  expect(cveRecords).toHaveLength(29);
  expect(cveRecords.slice(0, 5).map((record) => record.cve)).toEqual(['CVE-2026-61663', 'CVE-2026-61726', 'CVE-2026-94612', 'CVE-2026-103267', 'CVE-2026-103283']);
  expect(cveRecords.every((record) => record.score === undefined || record.score > 0)).toBe(true);
  expect(cveRecords.filter((record) => record.cve === 'Pending')).toHaveLength(8);
  expect(cveRecords.filter((record) => record.program === 'TOTOLINK/X6000R')).toHaveLength(3);
  expect(cveRecords.filter((record) => record.program === 'TOTOLINK/A950RG')).toHaveLength(7);
  const pendingWithAdvisories = cveRecords.filter((record) => record.advisoryUrl);
  expect(pendingWithAdvisories).toHaveLength(15);
  expect(pendingWithAdvisories.filter((record) => record.cve === 'Pending')).toHaveLength(8);
  expect(pendingWithAdvisories.every((record) => record.advisoryUrl?.startsWith('https://github.com/'))).toBe(true);
  expect(cveRecords.filter((record) => record.program === 'OpenAEV-Platform/openaev').map(({ cve, severity, score }) => ({ cve, severity, score }))).toEqual([
    { cve: 'Pending', severity: 'High', score: 8.1 },
    { cve: 'Pending', severity: 'High', score: 8.1 },
    { cve: 'Pending', severity: 'High', score: 7.5 }
  ]);
  expect(cveRecords.filter((record) => record.program === 'nautobot')).toHaveLength(2);
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-94612', program: 'goauthentik/authentik', severity: 'High', score: 7.4, writeup: 'cve-2026-94612-authentik-saml-audience' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-105679', program: 'TryGhost/Ghost', severity: 'High', score: 7.3, writeup: 'cve-2026-105679-ghost-file-upload-xss' });
  expect(cveRecords).toContainEqual({ category: 'IoT', cve: 'CVE-2026-138670', program: 'TOTOLINK/X6000R', severity: 'Critical', score: 9.8, writeup: 'cve-2026-138670-totolink-x6000r-unauth-rce' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-145634', program: 'grokability/snipe-it', severity: 'Moderate', score: 5.4, writeup: 'cve-2026-145634-snipe-it-csv-injection', advisoryUrl: 'https://github.com/grokability/snipe-it/security/advisories/GHSA-r5q4-mrrm-f59q' });
  expect(cveRecords.filter((record) => record.cve === 'Pending').every((record) => record.writeup === '')).toBe(true);
  expect(cveRecords.filter((record) => record.cve !== 'Pending')).toHaveLength(21);
  expect(cveRecords.filter((record) => record.program === 'TryGhost/Ghost' && record.score === 7.3).map((record) => record.cve)).toEqual(['CVE-2026-105679']);
  expect(cveRecords.filter((record) => record.program === 'TryGhost/Ghost' && record.score === 4.3 && record.advisoryUrl)).toHaveLength(2);
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-103267', program: 'TryGhost/Ghost', severity: 'Moderate', score: 4.3, writeup: 'cve-2026-103267-ghost-staff-invite-email', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-xcgh-2828-cvmx' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-103283', program: 'TryGhost/Ghost', severity: 'High', score: 8.1, writeup: 'cve-2026-103283-ghost-session-2fa-bypass', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-q55r-w7fh-rmh6' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-103284', program: 'TryGhost/Ghost', severity: 'Moderate', score: 4.3, writeup: 'cve-2026-103284-ghost-feedback-disclosure', advisoryUrl: 'https://github.com/TryGhost/Ghost/security/advisories/GHSA-vm82-r49m-224q' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-109307', program: 'craftcms', severity: 'Moderate', score: 4.7, writeup: 'cve-2026-109307-craftcms-2fa-returnurl-xss', advisoryUrl: 'https://github.com/craftcms/cms/security/advisories/GHSA-w5rh-mhxj-wr8r' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-130697', program: 'nocodb', severity: 'High', score: 7.1, writeup: 'cve-2026-130697-nocodb-invite-token-disclosure', advisoryUrl: 'https://github.com/nocodb/nocodb/security/advisories/GHSA-hm8p-622v-9c6j' });
  expect(cveRecords).toContainEqual({ cve: 'CVE-2026-135210', program: 'plane', severity: 'Moderate', score: 5.4, writeup: 'cve-2026-135210-plane-draft-authorization-bypass', advisoryUrl: 'https://github.com/makeplane/plane/security/advisories/GHSA-vfqm-7rh7-84hq' });
  expect(cveRecords.find((record) => record.program === 'Baserow')?.score).toBe(7.5);
  expect(cveRecords).toContainEqual({ cve: 'Pending', program: 'TandoorRecipes/recipes', severity: 'Moderate', score: 5.4, writeup: '', advisoryUrl: 'https://github.com/TandoorRecipes/recipes/security/advisories/GHSA-5p9v-743w-79h3#event-1213988' });
});

it('parses the numeric part of a CVE id for ordering', () => {
  expect(cveNumber('CVE-2026-61663')).toBe(61663);
  expect(cveNumber('CVE-2026-61726')).toBe(61726);
  expect(cveNumber('Pending')).toBe(Number.MAX_SAFE_INTEGER);
});

it('ranks severity so Moderate < High < Critical', () => {
  expect(severityRank.Moderate).toBeLessThan(severityRank.High);
  expect(severityRank.High).toBeLessThan(severityRank.Critical);
});

it('keeps assigned CVEs first in either ID direction and pending severity/scores descending', () => {
  for (const ascending of [true, false]) {
    const sorted = [...cveRecords].sort((a, b) => compareCves(a, b, ascending));
    const ids = cveRecords.filter(r => r.cve !== 'Pending').map(r => r.cve);
    expect(sorted.slice(0, ids.length).map(r => r.cve)).toEqual(ascending ? ids : [...ids].reverse());
    const pending = sorted.slice(ids.length);
    expect(pending.every((r) => r.cve === 'Pending')).toBe(true);
    for (let i = 1; i < pending.length; i++) {
      expect(severityRank[pending[i - 1].severity]).toBeGreaterThanOrEqual(severityRank[pending[i].severity]);
      if (pending[i - 1].severity === pending[i].severity) expect(pending[i - 1].score ?? 0).toBeGreaterThanOrEqual(pending[i].score ?? 0);
    }
  }
});

it('uses severity before score for pending records and preserves equal-risk ties', () => {
  const records: CveRecord[] = [
    { cve: 'Pending', program: 'first high', severity: 'High', score: 8.1, writeup: '' },
    { cve: 'Pending', program: 'critical', severity: 'Critical', score: 8.0, writeup: '' },
    { cve: 'Pending', program: 'second high', severity: 'High', score: 8.1, writeup: '' }
  ];
  expect(records.sort(compareCves).map((r) => r.program)).toEqual(['critical', 'first high', 'second high']);
});
