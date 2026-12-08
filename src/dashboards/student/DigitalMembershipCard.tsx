import React, { useRef, useState } from 'react';
import { ShieldCheck, QrCode, Sparkles, Download } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { SmartImage } from '@/components/ui/SmartImage';
import { Badge } from '@/components/ui/Badge';
import { useEcosystem } from '@/context/EcosystemContext';
import { downloadMembershipCardSvg } from '@/utils/exportCardSvg';
import type { User } from '@/types';

interface DigitalMembershipCardProps {
  user: User;
  societyName: string;
  shortName: string;
}

export const DigitalMembershipCard: React.FC<DigitalMembershipCardProps> = ({
  user,
  societyName,
  shortName,
}) => {
  const { effectiveAnimationsEnabled } = useEcosystem();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!effectiveAnimationsEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <div style={{ perspective: '1000px' }}>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
        style={
          effectiveAnimationsEnabled
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: tilt.active
                  ? 'transform 0.08s ease-out'
                  : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }
            : undefined
        }
        className="relative overflow-hidden rounded-3xl border border-electric-500/40 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 p-6 text-white shadow-2xl will-change-transform"
      >
        {/* Holographic Foil Sheen */}
        {effectiveAnimationsEnabled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.45 : 0.12,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(34,211,238,0.45), rgba(139,92,246,0.2) 40%, transparent 72%)`,
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-neon-400/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl"
        />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <BrandLogo shortName={shortName} societyName={societyName} size="sm" />
          <Badge tone="emerald">
            <ShieldCheck className="h-3.5 w-3.5" />
            {user.membershipStatus} (Demo)
          </Badge>
        </div>

        <div className="relative z-10 mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <SmartImage
            src={user.avatar}
            alt={user.fullName}
            fallbackLabel={user.fullName}
            className="h-20 w-20 rounded-2xl border-2 border-neon-400/50"
          />
          <div className="flex-1">
            <p className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-widest text-neon-400">
              <Sparkles className="h-3 w-3" />
              {user.designation}
            </p>
            <h3 className="mt-0.5 font-heading text-2xl font-bold">{user.fullName}</h3>
            <p className="text-xs text-slate-300">
              {user.department} · {user.academicYear}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 sm:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-400">Membership ID</p>
            <p className="mt-0.5 font-mono text-xs font-semibold text-white">{user.membershipId}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase text-slate-400">Primary Guild</p>
            <p className="mt-0.5 text-xs font-semibold text-neon-400">{user.primaryDomain}</p>
          </div>
          <div className="flex items-center justify-end gap-2">
            <div className="rounded-xl border border-white/15 bg-white/10 p-2 text-neon-400">
              <QrCode className="h-6 w-6" />
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[10px] text-slate-400">
            Demo Identity Preview — Official validation requires backend verification.
          </p>
          <button
            type="button"
            onClick={() =>
              downloadMembershipCardSvg({
                societyName,
                fullName: user.fullName,
                designation: user.designation,
                department: user.department,
                membershipId: user.membershipId,
                primaryDomain: user.primaryDomain,
                status: user.membershipStatus,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:border-neon-400"
          >
            <Download className="h-3 w-3" />
            Save SVG Card
          </button>
        </div>
      </div>
    </div>
  );
};
