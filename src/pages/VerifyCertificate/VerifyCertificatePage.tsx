import React, { useState } from 'react';
import { ShieldCheck, ShieldX, Search, Award, Download } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/utils/cn';
import { downloadCertificateSvg } from '@/utils/exportCardSvg';
import type { CertificateRecord } from '@/types';

export const VerifyCertificatePage: React.FC = () => {
  const { certificates } = useEcosystem();
  const [code, setCode] = useState('ADS-2026-NH-0042');
  const [result, setResult] = useState<CertificateRecord | null | 'not-found'>(() =>
    certificates.find((c) => c.certificateId === 'ADS-2026-NH-0042') ?? null
  );

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) return;
    const match = certificates.find((c) => c.certificateId.toUpperCase() === trimmed);
    setResult(match ?? 'not-found');
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <Badge tone="cyan" className="mb-3">
          Credential Verification (Demo Registry)
        </Badge>
        <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
          Certificate Verification
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Enter a certificate ID to validate authenticity against the ADS demonstration registry.
        </p>
      </div>

      <form onSubmit={handleVerify} className="glass-card mt-8 flex flex-col gap-3 p-5 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter Certificate ID (e.g. ADS-2026-NH-0042)"
            aria-label="Certificate Verification ID"
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 font-mono text-sm uppercase text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
        </div>
        <Button type="submit" variant="primary">
          Verify Certificate
        </Button>
      </form>

      {/* Quick sample IDs */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>Try sample IDs:</span>
        {certificates.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCode(c.certificateId);
              setResult(c);
            }}
            className="rounded-lg border border-slate-200 px-2 py-0.5 font-mono text-[11px] hover:border-electric-500 dark:border-white/10"
          >
            {c.certificateId}
          </button>
        ))}
      </div>

      {result === 'not-found' && (
        <div className="mt-8 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-center">
          <ShieldX className="mx-auto h-10 w-10 text-rose-500" />
          <h2 className="mt-3 font-heading text-xl font-bold text-rose-600 dark:text-rose-400">
            Invalid or Unknown Certificate ID
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            No matching record was found for <code className="font-mono">{code}</code>.
          </p>
        </div>
      )}

      {result && result !== 'not-found' && (
        <div className="glass-card mt-8 overflow-hidden border-emerald-500/40">
          <div className="flex items-center justify-between border-b border-slate-200 bg-emerald-500/10 px-6 py-4 dark:border-white/10">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-emerald-500" />
              <span className="font-heading text-base font-bold text-emerald-700 dark:text-emerald-300">
                Status: {result.status} Demo Credential
              </span>
            </div>
            <Badge tone="emerald">{result.domain}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Recipient Name</p>
              <p className="mt-1 font-heading text-lg font-bold text-slate-900 dark:text-white">
                {result.recipientName}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Verification ID</p>
              <p className="mt-1 font-mono text-sm font-semibold text-electric-600 dark:text-neon-400">
                {result.certificateId}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs uppercase tracking-wider text-slate-500">Certificate Title</p>
              <p className="mt-1 flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                <Award className="h-4 w-4 text-amber-400" />
                {result.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Program: {result.eventOrProgram}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Issuing Organization</p>
              <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                {result.issuingOrganization}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Issue Date</p>
              <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                {formatDate(result.issueDate)}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/10 sm:col-span-2">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Demo preview credential — official verification runs server-side in production.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadCertificateSvg(result)}
              >
                <Download className="h-3.5 w-3.5" />
                Download SVG Preview
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
