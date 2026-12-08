import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Award, ShieldCheck, ArrowRight, Flame } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';

export const AchievementsPage: React.FC = () => {
  const { leaderboard, achievements, domains } = useEcosystem();
  const [domainFilter, setDomainFilter] = useState('All');

  const filteredLeaderboard = leaderboard.filter(
    (entry) => domainFilter === 'All' || entry.domain === domainFilter
  );

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Badge tone="amber" className="mb-3">
            Gamification & Credentials (Demo Data)
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Achievements & Leaderboard
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Points recognize verified workshop attendance, hackathon demos, open-source PRs, and
            mentorship. Production points are assigned strictly via authorized backend workflows.
          </p>
        </div>

        <Link to="/verify-certificate">
          <Button variant="primary">
            <ShieldCheck className="h-4 w-4" />
            Verify a Certificate
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>

      {/* Top Contributors Leaderboard */}
      <section className="glass-card p-6 sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900 dark:text-white">
            <Trophy className="h-6 w-6 text-amber-400" />
            Top Contributors
          </h2>
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            aria-label="Filter leaderboard by domain"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
          >
            <option value="All">All Technical Domains</option>
            {domains.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500 dark:border-white/10 dark:text-slate-400">
                <th className="py-3 pr-4">Rank</th>
                <th className="py-3 pr-4">Member</th>
                <th className="py-3 pr-4">Primary Domain</th>
                <th className="py-3 pr-4">Projects</th>
                <th className="py-3 pr-4">Events</th>
                <th className="py-3 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
              {filteredLeaderboard.map((row, idx) => (
                <tr key={row.userId} className="hover:bg-slate-50/70 dark:hover:bg-white/5">
                  <td className="py-3.5 pr-4 font-heading font-bold text-slate-900 dark:text-white">
                    #{idx + 1}
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-center gap-3">
                      <SmartImage
                        src={row.avatar}
                        alt={row.name}
                        fallbackLabel={row.name}
                        className="h-9 w-9 rounded-full"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{row.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {row.department}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4 text-xs text-slate-600 dark:text-slate-300">
                    {row.domain}
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-xs">{row.projectsCount}</td>
                  <td className="py-3.5 pr-4 font-mono text-xs">{row.eventsAttended}</td>
                  <td className="py-3.5 text-right font-mono font-bold text-electric-600 dark:text-neon-400">
                    {row.points.toLocaleString()} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Badges & Milestones */}
      <section className="space-y-5">
        <h2 className="flex items-center gap-2 font-heading text-2xl font-bold text-slate-900 dark:text-white">
          <Award className="h-6 w-6 text-electric-500 dark:text-neon-400" />
          Society Achievement Badges
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((ach) => (
            <div key={ach.id} className="glass-card p-5">
              <div className="flex items-center justify-between">
                <Badge tone={ach.tier === 'Platinum' ? 'cyan' : ach.tier === 'Gold' ? 'amber' : 'blue'}>
                  {ach.tier} Tier
                </Badge>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-electric-600 dark:text-neon-400">
                  <Flame className="h-3.5 w-3.5" />+{ach.points} pts
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 dark:text-white">
                {ach.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
