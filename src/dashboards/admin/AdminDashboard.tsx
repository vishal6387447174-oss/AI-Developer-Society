import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Calendar,
  FolderGit2,
  Cpu,
  UserCog,
  BookOpen,
  Image as ImageIcon,
  Megaphone,
  FileBadge2,
  ShieldAlert,
  Paintbrush,
  BarChart3,
  ScrollText,
  Settings,
  Download,
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  Star,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { DashboardLayout, type SidebarNavItem } from '@/layouts/DashboardLayout';
import { WebsiteAppearanceStudio } from './WebsiteAppearanceStudio';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { EmptyState } from '@/components/ui/StateViews';
import type {
  EventCategory,
  EventStatus,
  GalleryItem,
  RecruitmentStatus,
  ResourceCategory,
  TeamCategory,
} from '@/types';

const MEMBER_GROWTH_DATA = [
  { month: 'Jul', members: 210, projects: 24 },
  { month: 'Aug', members: 265, projects: 31 },
  { month: 'Sep', members: 318, projects: 42 },
  { month: 'Oct', members: 364, projects: 51 },
  { month: 'Nov', members: 398, projects: 61 },
  { month: 'Dec', members: 420, projects: 68 },
];

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const AdminDashboard: React.FC = () => {
  const {
    websiteConfig,
    updateWebsiteConfig,
    currentUser,
    users,
    setUsers,
    domains,
    setDomains,
    events,
    setEvents,
    eventRegistrations,
    projects,
    updateProjectStatus,
    teamMembers,
    setTeamMembers,
    resources,
    setResources,
    recruitmentApplications,
    updateRecruitmentApplication,
    certificates,
    issueCertificate,
    gallery,
    setGallery,
    announcements,
    addAnnouncement,
    communityPosts,
    deleteCommunityPost,
    auditLogs,
    addAuditLog,
    pushToast,
  } = useEcosystem();

  const [activeTab, setActiveTab] = useState('overview');
  const [memberSearch, setMemberSearch] = useState('');
  const [recDomainFilter, setRecDomainFilter] = useState('All');

  // Modals & forms state
  const [newEventOpen, setNewEventOpen] = useState(false);
  const [evtTitle, setEvtTitle] = useState('');
  const [evtCategory, setEvtCategory] = useState<EventCategory>('Workshop');
  const [evtDate, setEvtDate] = useState('2027-01-18');
  const [evtVenue, setEvtVenue] = useState('Innovation Lab 101');
  const [evtDesc, setEvtDesc] = useState('');

  const [newCertOpen, setNewCertOpen] = useState(false);
  const [certRecipient, setCertRecipient] = useState('');
  const [certTitle, setCertTitle] = useState('');
  const [certProgram, setCertProgram] = useState('');
  const [certDomain, setCertDomain] = useState('Artificial Intelligence');

  const [annTitle, setAnnTitle] = useState('');
  const [annMessage, setAnnMessage] = useState('');

  const [galTitle, setGalTitle] = useState('');
  const [galUrl, setGalUrl] = useState('');
  const [galCat, setGalCat] = useState<GalleryItem['category']>('Workshops');

  const [teamName, setTeamName] = useState('');
  const [teamDesig, setTeamDesig] = useState('');
  const [teamCat, setTeamCat] = useState<TeamCategory>('AI/ML Team');

  const [resTitle, setResTitle] = useState('');
  const [resCat, setResCat] = useState<ResourceCategory>('AI & Machine Learning');
  const [resUrl, setResUrl] = useState('');

  const [confirmDeleteId, setConfirmDeleteId] = useState<{ type: 'event'; id: string; label: string } | null>(
    null
  );

  const pendingApps = recruitmentApplications.filter(
    (a) => a.status === 'Submitted' || a.status === 'Under Review'
  ).length;
  const pendingProjects = projects.filter(
    (p) => p.status === 'Submitted' || p.status === 'Under Review'
  ).length;

  const navItems: SidebarNavItem[] = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'members', label: 'Member Management', icon: Users, badge: users.length },
    { id: 'recruitment', label: 'Recruitment', icon: UserPlus, badge: pendingApps },
    { id: 'events', label: 'Event Management', icon: Calendar, badge: events.length },
    { id: 'projects', label: 'Project Management', icon: FolderGit2, badge: pendingProjects },
    { id: 'domains', label: 'Domain Management', icon: Cpu },
    { id: 'team', label: 'Team Management', icon: UserCog },
    { id: 'resources', label: 'Resource Management', icon: BookOpen },
    { id: 'gallery', label: 'Gallery Management', icon: ImageIcon },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'certificates', label: 'Certificates', icon: FileBadge2 },
    { id: 'moderation', label: 'Community Moderation', icon: ShieldAlert },
    { id: 'appearance', label: 'Appearance Studio', icon: Paintbrush },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'logs', label: 'Activity Logs', icon: ScrollText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evtTitle.trim()) return;
    const slug = `${evtTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    setEvents((prev) => [
      {
        id: `evt-${Date.now()}`,
        slug,
        title: evtTitle.trim(),
        category: evtCategory,
        status: 'Upcoming',
        date: evtDate,
        time: '03:00 PM – 05:00 PM',
        venue: evtVenue,
        mode: 'In-Person',
        banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
        shortDescription: evtDesc || 'Newly scheduled ADS technical session.',
        description: evtDesc || 'Newly scheduled ADS technical session.',
        domainId: domains[0]?.id ?? 'dom-ai',
        registrationDeadline: evtDate,
        registrationOpen: true,
        capacity: 100,
        registeredCount: 0,
        schedule: [{ time: '03:00 PM', activity: 'Session Kickoff' }],
        speakers: [
          {
            name: currentUser?.fullName ?? 'ADS Lead',
            role: 'Organizer',
            org: 'ADS',
            avatar: currentUser?.avatar ?? '',
          },
        ],
        organizers: ['ADS Admin Team'],
        requirements: ['Valid student ID'],
        faqs: [],
      },
      ...prev,
    ]);
    addAuditLog('Created Event', evtTitle.trim(), 'info');
    pushToast('Event created!', evtTitle.trim(), 'success');
    setEvtTitle('');
    setEvtDesc('');
    setNewEventOpen(false);
  };

  const handleIssueCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certRecipient.trim() || !certTitle.trim()) return;
    const code = `ADS-2026-CRT-${Math.floor(1000 + Math.random() * 9000)}`;
    issueCertificate({
      certificateId: code,
      recipientUserId: 'usr-student-1',
      recipientName: certRecipient.trim(),
      title: certTitle.trim(),
      eventOrProgram: certProgram.trim() || 'ADS Official Program',
      issuingOrganization: `${websiteConfig.societyName} (Demo Credential)`,
      issueDate: new Date().toISOString().slice(0, 10),
      domain: certDomain,
      status: 'Valid',
    });
    setCertRecipient('');
    setCertTitle('');
    setCertProgram('');
    setNewCertOpen(false);
  };

  const filteredMembers = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(memberSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(memberSearch.toLowerCase()) ||
      u.primaryDomain.toLowerCase().includes(memberSearch.toLowerCase())
  );

  return (
    <DashboardLayout
      title="Society Administration Portal"
      roleLabel={currentUser?.role === 'superadmin' ? 'Super Admin Access' : 'Society Admin'}
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* 1. OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Executive KPI Spotlight Grid */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: 'Total Members', value: users.length, sub: `${users.filter((u) => u.membershipStatus === 'Active').length} active`, icon: Users, tab: 'members', alert: false },
              { label: 'Pending Applications', value: pendingApps, sub: 'Recruitment review', icon: UserPlus, tab: 'recruitment', alert: pendingApps > 0 },
              { label: 'Upcoming Events', value: events.filter((e) => e.status === 'Upcoming').length, sub: `${eventRegistrations.filter((r) => r.status !== 'Cancelled').length} total seats`, icon: Calendar, tab: 'events', alert: false },
              { label: 'Pending Project Reviews', value: pendingProjects, sub: `${projects.length} total builds`, icon: FolderGit2, tab: 'projects', alert: pendingProjects > 0 },
            ].map((stat) => (
              <SpotlightCard
                key={stat.label}
                onClick={() => setActiveTab(stat.tab)}
                className="cursor-pointer p-5 transition hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-500/10 text-electric-600 dark:text-neon-400">
                    <stat.icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <p className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                    {stat.value}
                  </p>
                  {stat.alert && <Badge tone="amber">Action</Badge>}
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {stat.sub}
                </p>
              </SpotlightCard>
            ))}
          </div>

          {/* Live Velocity Chart + Pending Queue */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <section className="glass-card p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    Ecosystem Growth Velocity (Demo)
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Monthly active members & project shipments
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setActiveTab('analytics')}>
                  Full Analytics →
                </Button>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MEMBER_GROWTH_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                    <YAxis stroke="#94A3B8" fontSize={11} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="members"
                      stroke="#3B82F6"
                      fill="#3B82F6"
                      fillOpacity={0.2}
                    />
                    <Area
                      type="monotone"
                      dataKey="projects"
                      stroke="#22D3EE"
                      fill="#22D3EE"
                      fillOpacity={0.2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="glass-card flex flex-col justify-between p-6 lg:col-span-5">
              <div>
                <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                  Command Shortcuts
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Direct controls for appearance, events, and credentials
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Button variant="primary" size="sm" onClick={() => setActiveTab('appearance')}>
                    <Paintbrush className="h-3.5 w-3.5" /> Appearance Studio
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setNewEventOpen(true)}>
                    <Plus className="h-3.5 w-3.5" /> Create Event
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => setNewCertOpen(true)}>
                    <FileBadge2 className="h-3.5 w-3.5" /> Issue Certificate
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('logs')}>
                    <ScrollText className="h-3.5 w-3.5" /> Audit Logs
                  </Button>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200 pt-4 dark:border-white/[0.08]">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Pending Project Queue
                </p>
                {projects.filter((p) => p.status === 'Submitted' || p.status === 'Under Review')
                  .length === 0 ? (
                  <p className="text-xs text-slate-500">All submissions reviewed.</p>
                ) : (
                  projects
                    .filter((p) => p.status === 'Submitted' || p.status === 'Under Review')
                    .slice(0, 2)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 p-2.5 dark:border-white/[0.08]"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900 dark:text-white">
                            {p.title}
                          </p>
                          <p className="text-[11px] text-slate-500">{p.category}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => updateProjectStatus(p.id, 'Published', true)}
                        >
                          Publish
                        </Button>
                      </div>
                    ))
                )}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* 2. MEMBER MANAGEMENT */}
      {activeTab === 'members' && (
        <div className="glass-card space-y-4 p-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Member Directory ({filteredMembers.length})
            </h2>
            <div className="flex flex-wrap gap-2">
              <input
                type="search"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Search members..."
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  downloadCsv('ads-members.csv', [
                    ['Name', 'Email', 'Student ID', 'Domain', 'Role', 'Status'],
                    ...users.map((u) => [
                      u.fullName,
                      u.email,
                      u.studentId,
                      u.primaryDomain,
                      u.role,
                      u.membershipStatus,
                    ]),
                  ])
                }
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 uppercase text-slate-500 dark:border-white/10">
                  <th className="py-2.5 pr-3">Name</th>
                  <th className="py-2.5 pr-3">Email</th>
                  <th className="py-2.5 pr-3">Primary Domain</th>
                  <th className="py-2.5 pr-3">Role</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {filteredMembers.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white">
                      {u.fullName}
                    </td>
                    <td className="py-3 pr-3 text-slate-500">{u.email}</td>
                    <td className="py-3 pr-3">{u.primaryDomain}</td>
                    <td className="py-3 pr-3 uppercase font-mono">{u.role}</td>
                    <td className="py-3 pr-3">
                      <Badge tone={u.membershipStatus === 'Active' ? 'emerald' : 'neutral'}>
                        {u.membershipStatus}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setUsers((prev) =>
                            prev.map((m) =>
                              m.id === u.id
                                ? {
                                    ...m,
                                    membershipStatus:
                                      m.membershipStatus === 'Active' ? 'Inactive' : 'Active',
                                  }
                                : m
                            )
                          );
                          addAuditLog('Toggled member status', u.fullName, 'warning');
                        }}
                      >
                        {u.membershipStatus === 'Active' ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. RECRUITMENT MANAGEMENT */}
      {activeTab === 'recruitment' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Recruitment Applications
            </h2>
            <select
              value={recDomainFilter}
              onChange={(e) => setRecDomainFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-navy-900 dark:text-white"
            >
              <option value="All">All Domains</option>
              {domains.map((d) => (
                <option key={d.id} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-4">
            {recruitmentApplications
              .filter((a) => recDomainFilter === 'All' || a.preferredDomain === recDomainFilter)
              .map((app) => (
                <div key={app.id} className="glass-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                        {app.fullName} · <span className="text-electric-600 dark:text-neon-400">{app.preferredDomain}</span>
                      </h3>
                      <p className="text-xs text-slate-500">
                        {app.collegeEmail} · {app.department} ({app.year}) · ID: {app.studentId}
                      </p>
                      <p className="mt-2 text-xs text-slate-700 dark:text-slate-300">
                        <strong>Skills:</strong> {app.skills}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        <strong>Motivation:</strong> {app.motivation}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          updateRecruitmentApplication(app.id, {
                            status: e.target.value as RecruitmentStatus,
                          })
                        }
                        aria-label={`Update status for ${app.fullName}`}
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold dark:border-white/10 dark:bg-navy-950 dark:text-white"
                      >
                        {[
                          'Submitted',
                          'Under Review',
                          'Shortlisted',
                          'Interview Scheduled',
                          'Selected',
                          'Rejected',
                        ].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          updateRecruitmentApplication(app.id, {
                            status: 'Interview Scheduled',
                            interviewDate: '2026-12-21 05:00 PM',
                          })
                        }
                      >
                        Schedule Interview
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. EVENT MANAGEMENT */}
      {activeTab === 'events' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Events & Registrations
            </h2>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  downloadCsv('event-registrations.csv', [
                    ['Event ID', 'Name', 'Email', 'Department', 'Status'],
                    ...eventRegistrations.map((r) => [
                      r.eventId,
                      r.userName,
                      r.userEmail,
                      r.department,
                      r.status,
                    ]),
                  ])
                }
              >
                <Download className="h-3.5 w-3.5" /> Export Participants
              </Button>
              <Button variant="primary" size="sm" onClick={() => setNewEventOpen(true)}>
                <Plus className="h-3.5 w-3.5" /> Create Event
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {events.map((evt) => (
              <div
                key={evt.id}
                className="glass-card flex flex-wrap items-center justify-between gap-4 p-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {evt.title}
                    </span>
                    <Badge tone="cyan">{evt.category}</Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {evt.date} · {evt.venue} · {evt.registeredCount}/{evt.capacity} registered
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={evt.status}
                    onChange={(e) => {
                      const nextStatus = e.target.value as EventStatus;
                      setEvents((prev) =>
                        prev.map((item) =>
                          item.id === evt.id ? { ...item, status: nextStatus } : item
                        )
                      );
                      addAuditLog(`Changed event status to ${nextStatus}`, evt.title, 'info');
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Past">Past</option>
                    <option value="Archived">Archived</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmDeleteId({ type: 'event', id: evt.id, label: evt.title })
                    }
                    aria-label={`Delete ${evt.title}`}
                    className="rounded-lg p-2 text-rose-500 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. PROJECT MANAGEMENT */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Project Review & Showcase Publishing
          </h2>
          <div className="space-y-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="glass-card flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2">
                    <Badge tone="blue">{p.category}</Badge>
                    <Badge
                      tone={
                        p.status === 'Published' || p.status === 'Approved'
                          ? 'emerald'
                          : p.status === 'Rejected'
                          ? 'rose'
                          : 'amber'
                      }
                    >
                      {p.status}
                    </Badge>
                    {p.featured && <Badge tone="cyan">Featured</Badge>}
                  </div>
                  <h3 className="mt-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{p.shortDescription}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => updateProjectStatus(p.id, 'Published', p.featured)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Publish
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateProjectStatus(p.id, p.status, !p.featured)}
                  >
                    <Star className="h-3.5 w-3.5" /> {p.featured ? 'Unfeature' : 'Feature'}
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => updateProjectStatus(p.id, 'Rejected', false)}
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. DOMAIN MANAGEMENT */}
      {activeTab === 'domains' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {domains.map((dom) => (
            <div key={dom.id} className="glass-card space-y-3 p-5">
              <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                {dom.name}
              </h3>
              <input
                value={dom.tagline}
                onChange={(e) =>
                  setDomains((prev) =>
                    prev.map((d) => (d.id === dom.id ? { ...d, tagline: e.target.value } : d))
                  )
                }
                aria-label={`${dom.name} tagline`}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              <p className="text-xs text-slate-500">
                Coordinator: {dom.coordinatorName} · Members: {dom.memberCount}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 7. TEAM MANAGEMENT */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!teamName.trim() || !teamDesig.trim()) return;
              setTeamMembers((prev) => [
                {
                  id: `tm-${Date.now()}`,
                  fullName: teamName.trim(),
                  designation: teamDesig.trim(),
                  category: teamCat,
                  department: 'Engineering',
                  bio: 'Added via Admin Team Management.',
                  avatar:
                    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
                  interests: ['AI Systems'],
                  skills: ['Python', 'React'],
                  featuredOnHome: false,
                },
                ...prev,
              ]);
              addAuditLog('Added Team Member', teamName.trim(), 'info');
              pushToast('Team member added', teamName.trim(), 'success');
              setTeamName('');
              setTeamDesig('');
            }}
            className="glass-card grid grid-cols-1 gap-3 p-5 sm:grid-cols-4"
          >
            <input
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="Full Name"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <input
              value={teamDesig}
              onChange={(e) => setTeamDesig(e.target.value)}
              placeholder="Designation"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <select
              value={teamCat}
              onChange={(e) => setTeamCat(e.target.value as TeamCategory)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            >
              <option value="AI/ML Team">AI/ML Team</option>
              <option value="Web Development Team">Web Development Team</option>
              <option value="App Development Team">App Development Team</option>
              <option value="Graphics & UI/UX Team">Graphics & UI/UX Team</option>
              <option value="Event Management Team">Event Management Team</option>
            </select>
            <Button type="submit" variant="primary" size="sm">
              Add Coordinator
            </Button>
          </form>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {teamMembers.map((tm) => (
              <div key={tm.id} className="glass-card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{tm.fullName}</p>
                  <p className="text-xs text-electric-600 dark:text-neon-400">{tm.designation}</p>
                  <p className="text-[11px] text-slate-500">{tm.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setTeamMembers((prev) => prev.filter((item) => item.id !== tm.id))
                  }
                  aria-label={`Remove ${tm.fullName}`}
                  className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. RESOURCE MANAGEMENT */}
      {activeTab === 'resources' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!resTitle.trim()) return;
              setResources((prev) => [
                {
                  id: `res-${Date.now()}`,
                  title: resTitle.trim(),
                  category: resCat,
                  type: 'Tutorial',
                  level: 'Intermediate',
                  duration: '1 Hour',
                  description: 'Authorized learning resource added by Society Admin.',
                  author: currentUser?.fullName ?? 'Admin',
                  authorized: true,
                  externalUrl: resUrl || 'https://react.dev/',
                  tags: [resCat],
                },
                ...prev,
              ]);
              pushToast('Resource added', resTitle.trim(), 'success');
              setResTitle('');
              setResUrl('');
            }}
            className="glass-card grid grid-cols-1 gap-3 p-5 sm:grid-cols-4"
          >
            <input
              value={resTitle}
              onChange={(e) => setResTitle(e.target.value)}
              placeholder="Resource Title"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <select
              value={resCat}
              onChange={(e) => setResCat(e.target.value as ResourceCategory)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            >
              <option value="AI & Machine Learning">AI & Machine Learning</option>
              <option value="Python">Python</option>
              <option value="Web Development">Web Development</option>
              <option value="Cloud Computing">Cloud Computing</option>
              <option value="Cybersecurity">Cybersecurity</option>
            </select>
            <input
              value={resUrl}
              onChange={(e) => setResUrl(e.target.value)}
              placeholder="https://..."
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <Button type="submit" variant="primary" size="sm">
              Add Resource
            </Button>
          </form>

          <div className="space-y-2.5">
            {resources.map((r) => (
              <div
                key={r.id}
                className="glass-card flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{r.title}</p>
                  <p className="text-xs text-slate-500">{r.category} · {r.type}</p>
                </div>
                <Button
                  size="sm"
                  variant={r.authorized ? 'secondary' : 'outline'}
                  onClick={() =>
                    setResources((prev) =>
                      prev.map((item) =>
                        item.id === r.id ? { ...item, authorized: !item.authorized } : item
                      )
                    )
                  }
                >
                  {r.authorized ? 'Authorized ✓' : 'Draft (Hidden)'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. GALLERY MANAGEMENT */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!galTitle.trim()) return;
              setGallery((prev) => [
                {
                  id: `gal-${Date.now()}`,
                  title: galTitle.trim(),
                  category: galCat,
                  imageUrl:
                    galUrl.trim() ||
                    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
                  caption: 'Uploaded via Admin Gallery Manager.',
                  date: new Date().toISOString().slice(0, 10),
                },
                ...prev,
              ]);
              pushToast('Gallery item added', galTitle.trim(), 'success');
              setGalTitle('');
              setGalUrl('');
            }}
            className="glass-card grid grid-cols-1 gap-3 p-5 sm:grid-cols-4"
          >
            <input
              value={galTitle}
              onChange={(e) => setGalTitle(e.target.value)}
              placeholder="Photo Title"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <select
              value={galCat}
              onChange={(e) => setGalCat(e.target.value as GalleryItem['category'])}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            >
              <option value="Workshops">Workshops</option>
              <option value="Hackathons">Hackathons</option>
              <option value="Seminars">Seminars</option>
              <option value="Project Exhibitions">Project Exhibitions</option>
            </select>
            <input
              value={galUrl}
              onChange={(e) => setGalUrl(e.target.value)}
              placeholder="Image URL (optional)"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <Button type="submit" variant="primary" size="sm">
              Upload Media
            </Button>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((g) => (
              <div key={g.id} className="glass-card flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{g.title}</p>
                  <p className="text-xs text-slate-500">{g.category}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setGallery((prev) => prev.filter((item) => item.id !== g.id))}
                  aria-label={`Delete ${g.title}`}
                  className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-500/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. ANNOUNCEMENTS */}
      {activeTab === 'announcements' && (
        <div className="space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!annTitle.trim() || !annMessage.trim()) return;
              addAnnouncement({
                title: annTitle.trim(),
                message: annMessage.trim(),
                category: 'General',
                publishedBy: currentUser?.fullName ?? 'Admin',
              });
              setAnnTitle('');
              setAnnMessage('');
            }}
            className="glass-card space-y-3 p-6"
          >
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
              Publish Society Announcement
            </h2>
            <input
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement Headline"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <textarea
              rows={3}
              value={annMessage}
              onChange={(e) => setAnnMessage(e.target.value)}
              placeholder="Announcement details..."
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
            <Button type="submit" variant="primary" size="sm">
              Publish Announcement
            </Button>
          </form>

          <div className="space-y-3">
            {announcements.map((a) => (
              <div key={a.id} className="glass-card p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {a.title}
                  </h3>
                  <Badge tone="blue">{a.publishedAt}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{a.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. CERTIFICATES */}
      {activeTab === 'certificates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Issued Certificates ({certificates.length})
            </h2>
            <Button variant="primary" size="sm" onClick={() => setNewCertOpen(true)}>
              <Plus className="h-3.5 w-3.5" /> Issue New Certificate
            </Button>
          </div>
          <div className="space-y-3">
            {certificates.map((c) => (
              <div key={c.id} className="glass-card flex flex-wrap items-center justify-between gap-3 p-4">
                <div>
                  <p className="font-mono text-xs font-bold text-electric-600 dark:text-neon-400">
                    {c.certificateId}
                  </p>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {c.recipientName} — {c.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {c.eventOrProgram} · {c.issueDate}
                  </p>
                </div>
                <Badge tone={c.status === 'Valid' ? 'emerald' : 'rose'}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 12. COMMUNITY MODERATION */}
      {activeTab === 'moderation' && (
        <div className="space-y-4">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Community Moderation Queue
          </h2>
          {communityPosts.length === 0 ? (
            <EmptyState
              title="No community posts"
              description="Discussion threads will appear here for moderation."
            />
          ) : (
            communityPosts.map((post) => (
              <div key={post.id} className="glass-card flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {post.title}
                    </span>
                    {post.reported && <Badge tone="rose">Flagged</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    By {post.authorName} · {post.domainGroup}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="danger"
                  onClick={() => deleteCommunityPost(post.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" /> Remove Post
                </Button>
              </div>
            ))
          )}
        </div>
      )}

      {/* 13. WEBSITE APPEARANCE STUDIO */}
      {activeTab === 'appearance' && <WebsiteAppearanceStudio />}

      {/* 14. ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="glass-card p-6">
            <h2 className="mb-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
              Member & Project Growth Trend (Demo)
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MEMBER_GROWTH_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="members"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.22}
                  />
                  <Area
                    type="monotone"
                    dataKey="projects"
                    stroke="#22D3EE"
                    fill="#22D3EE"
                    fillOpacity={0.22}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="glass-card p-6">
            <h2 className="mb-4 font-heading text-lg font-bold text-slate-900 dark:text-white">
              Domain Membership Popularity
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={domains.map((d) => ({ name: d.shortName, members: d.memberCount }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="members" fill="#8B5CF6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      )}

      {/* 15. ACTIVITY LOGS */}
      {activeTab === 'logs' && (
        <div className="glass-card space-y-3 p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Administrative Activity Logs
          </h2>
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 text-xs dark:border-white/10"
            >
              <div>
                <span className="font-bold text-slate-900 dark:text-white">{log.actorName}</span>{' '}
                <span className="text-slate-600 dark:text-slate-300">{log.action}</span> ·{' '}
                <span className="font-mono text-electric-600 dark:text-neon-400">{log.target}</span>
              </div>
              <span className="font-mono text-[11px] text-slate-500">{log.timestamp}</span>
            </div>
          ))}
        </div>
      )}

      {/* 16. SETTINGS */}
      {activeTab === 'settings' && (
        <div className="glass-card max-w-2xl space-y-4 p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Society Demo Metrics & Contact Settings
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Active Members Counter
              </label>
              <input
                type="number"
                value={websiteConfig.stats.activeMembers}
                onChange={(e) =>
                  updateWebsiteConfig({
                    ...websiteConfig,
                    stats: { ...websiteConfig.stats, activeMembers: Number(e.target.value) || 0 },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Projects Built Counter
              </label>
              <input
                type="number"
                value={websiteConfig.stats.projectsBuilt}
                onChange={(e) =>
                  updateWebsiteConfig({
                    ...websiteConfig,
                    stats: { ...websiteConfig.stats, projectsBuilt: Number(e.target.value) || 0 },
                  })
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>
          <p className="text-xs text-slate-500">
            Changes save immediately to the configured frontend data layer.
          </p>
        </div>
      )}

      {/* Create Event Modal */}
      <Modal
        isOpen={newEventOpen}
        onClose={() => setNewEventOpen(false)}
        title="Create Society Event"
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <input
            value={evtTitle}
            onChange={(e) => setEvtTitle(e.target.value)}
            required
            placeholder="Event Title"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <div className="grid grid-cols-2 gap-3">
            <select
              value={evtCategory}
              onChange={(e) => setEvtCategory(e.target.value as EventCategory)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            >
              <option value="Workshop">Workshop</option>
              <option value="Hackathon">Hackathon</option>
              <option value="Seminar">Seminar</option>
              <option value="Competition">Competition</option>
              <option value="Technical Session">Technical Session</option>
            </select>
            <input
              type="date"
              value={evtDate}
              onChange={(e) => setEvtDate(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
          <input
            value={evtVenue}
            onChange={(e) => setEvtVenue(e.target.value)}
            placeholder="Venue"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <textarea
            rows={3}
            value={evtDesc}
            onChange={(e) => setEvtDesc(e.target.value)}
            placeholder="Short description..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <Button type="submit" variant="primary" className="w-full">
            Publish Event
          </Button>
        </form>
      </Modal>

      {/* Issue Certificate Modal */}
      <Modal
        isOpen={newCertOpen}
        onClose={() => setNewCertOpen(false)}
        title="Issue Verifiable Demo Certificate"
      >
        <form onSubmit={handleIssueCert} className="space-y-4">
          <input
            value={certRecipient}
            onChange={(e) => setCertRecipient(e.target.value)}
            required
            placeholder="Recipient Full Name"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <input
            value={certTitle}
            onChange={(e) => setCertTitle(e.target.value)}
            required
            placeholder="Certificate Title (e.g. Best AI Architecture)"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <input
            value={certProgram}
            onChange={(e) => setCertProgram(e.target.value)}
            placeholder="Event or Program Name"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <select
            value={certDomain}
            onChange={(e) => setCertDomain(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          >
            {domains.map((d) => (
              <option key={d.id} value={d.name}>
                {d.name}
              </option>
            ))}
          </select>
          <Button type="submit" variant="primary" className="w-full">
            Generate & Issue Certificate
          </Button>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        title="Confirm Event Deletion"
        subtitle={`Are you sure you want to delete "${confirmDeleteId?.label}"?`}
        size="sm"
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setConfirmDeleteId(null)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (!confirmDeleteId) return;
              setEvents((prev) => prev.filter((e) => e.id !== confirmDeleteId.id));
              addAuditLog('Deleted Event', confirmDeleteId.label, 'critical');
              pushToast('Event deleted', confirmDeleteId.label, 'info');
              setConfirmDeleteId(null);
            }}
          >
            Delete Event
          </Button>
        </div>
      </Modal>
    </DashboardLayout>
  );
};
