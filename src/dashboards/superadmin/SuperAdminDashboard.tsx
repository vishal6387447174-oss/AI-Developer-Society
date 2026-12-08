import React, { useState } from 'react';
import {
  ShieldCheck,
  UserCog,
  KeyRound,
  ScrollText,
  Settings,
  Paintbrush,
  UserPlus,
} from 'lucide-react';
import { DashboardLayout, type SidebarNavItem } from '@/layouts/DashboardLayout';
import { WebsiteAppearanceStudio } from '@/dashboards/admin/WebsiteAppearanceStudio';
import { useEcosystem } from '@/context/EcosystemContext';
import { ALL_ADMIN_PERMISSIONS, STANDARD_ADMIN_PERMISSIONS } from '@/data/users';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { AdminPermission, UserRole } from '@/types';

export const SuperAdminDashboard: React.FC = () => {
  const {
    currentUser,
    users,
    setUsers,
    websiteConfig,
    updateWebsiteConfig,
    auditLogs,
    addAuditLog,
    pushToast,
  } = useEcosystem();

  const [activeTab, setActiveTab] = useState('admins');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'info' | 'warning' | 'critical'>('all');

  const navItems: SidebarNavItem[] = [
    { id: 'admins', label: 'Administrator Management', icon: UserCog },
    { id: 'permissions', label: 'RBAC Permissions', icon: KeyRound },
    { id: 'global', label: 'Global Configuration', icon: Settings },
    { id: 'appearance', label: 'Appearance Studio', icon: Paintbrush },
    { id: 'audit', label: 'Security Audit Logs', icon: ScrollText, badge: auditLogs.length },
  ];

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    if (userId === currentUser?.id) {
      pushToast('Action prevented', 'You cannot demote your own active Super Admin session.', 'error');
      return;
    }
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const permissions =
          newRole === 'superadmin'
            ? ALL_ADMIN_PERMISSIONS
            : newRole === 'admin'
            ? STANDARD_ADMIN_PERMISSIONS
            : undefined;
        return { ...u, role: newRole, permissions };
      })
    );
    addAuditLog(`Assigned role ${newRole}`, userId, 'critical');
    pushToast('Role updated', `User role changed to ${newRole.toUpperCase()}.`, 'success');
  };

  const togglePermission = (userId: string, perm: AdminPermission) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== userId) return u;
        const currentPerms = u.permissions ?? [];
        const exists = currentPerms.includes(perm);
        const nextPerms = exists
          ? currentPerms.filter((p) => p !== perm)
          : [...currentPerms, perm];
        return { ...u, permissions: nextPerms };
      })
    );
    addAuditLog(`Toggled permission ${perm}`, userId, 'warning');
  };

  const adminUsers = users.filter((u) => u.role === 'admin' || u.role === 'superadmin');

  return (
    <DashboardLayout
      title="Super Admin Governance Console"
      roleLabel="Super Admin · Root RBAC"
      navItems={navItems}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
    >
      {/* 1. ADMINISTRATOR MANAGEMENT */}
      {activeTab === 'admins' && (
        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <Badge tone="violet" className="mb-2">
                  Restricted Super Admin Control
                </Badge>
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Create, Promote & Remove Administrators
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Standard administrators cannot view or alter this panel. Production requires
                  server-side RBAC enforcement.
                </p>
              </div>
              <ShieldCheck className="h-8 w-8 text-violet-400" />
            </div>
          </div>

          <div className="glass-card overflow-x-auto p-6">
            <table className="w-full min-w-[640px] text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 uppercase text-slate-500 dark:border-white/10">
                  <th className="py-2.5 pr-4">Member</th>
                  <th className="py-2.5 pr-4">Email</th>
                  <th className="py-2.5 pr-4">Current Role</th>
                  <th className="py-2.5 text-right">Assign Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-white/10">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">
                      {u.fullName}
                    </td>
                    <td className="py-3 pr-4 text-slate-500">{u.email}</td>
                    <td className="py-3 pr-4">
                      <Badge
                        tone={
                          u.role === 'superadmin'
                            ? 'violet'
                            : u.role === 'admin'
                            ? 'cyan'
                            : 'neutral'
                        }
                      >
                        {u.role}
                      </Badge>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {(['student', 'admin', 'superadmin'] as UserRole[]).map((roleOption) => (
                          <Button
                            key={roleOption}
                            size="sm"
                            variant={u.role === roleOption ? 'primary' : 'outline'}
                            disabled={u.id === currentUser?.id && roleOption !== 'superadmin'}
                            onClick={() => handleRoleChange(u.id, roleOption)}
                          >
                            {roleOption}
                          </Button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. RBAC PERMISSIONS */}
      {activeTab === 'permissions' && (
        <div className="space-y-5">
          <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
            Granular Administrator Permissions
          </h2>
          {adminUsers.map((admin) => (
            <div key={admin.id} className="glass-card p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {admin.fullName}
                  </h3>
                  <p className="text-xs text-slate-500">{admin.email}</p>
                </div>
                <Badge tone={admin.role === 'superadmin' ? 'violet' : 'cyan'}>
                  {admin.role}
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                {ALL_ADMIN_PERMISSIONS.map((perm) => {
                  const checked = admin.permissions?.includes(perm) ?? false;
                  return (
                    <label
                      key={perm}
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-white/10"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={admin.role === 'superadmin'}
                        onChange={() => togglePermission(admin.id, perm)}
                      />
                      <span className="font-mono text-[11px]">{perm}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. GLOBAL CONFIGURATION */}
      {activeTab === 'global' && (
        <div className="glass-card max-w-3xl space-y-4 p-6">
          <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-slate-900 dark:text-white">
            <UserPlus className="h-5 w-5 text-electric-500" />
            Global Society & Institution Configuration
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                College / Institution Name
              </label>
              <input
                value={websiteConfig.collegeName}
                onChange={(e) =>
                  updateWebsiteConfig(
                    { ...websiteConfig, collegeName: e.target.value },
                    'Updated College Name'
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Faculty Advisor Name
              </label>
              <input
                value={websiteConfig.facultyAdvisorName}
                onChange={(e) =>
                  updateWebsiteConfig(
                    { ...websiteConfig, facultyAdvisorName: e.target.value },
                    'Updated Faculty Advisor'
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                Campus Address
              </label>
              <input
                value={websiteConfig.collegeAddress}
                onChange={(e) =>
                  updateWebsiteConfig(
                    { ...websiteConfig, collegeAddress: e.target.value },
                    'Updated Campus Address'
                  )
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. APPEARANCE STUDIO */}
      {activeTab === 'appearance' && <WebsiteAppearanceStudio />}

      {/* 5. AUDIT LOGS */}
      {activeTab === 'audit' && (
        <div className="glass-card space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              System Audit Logs
            </h2>
            <select
              value={severityFilter}
              onChange={(e) =>
                setSeverityFilter(e.target.value as 'all' | 'info' | 'warning' | 'critical')
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs dark:border-white/10 dark:bg-navy-950 dark:text-white"
            >
              <option value="all">All Severities</option>
              <option value="info">Info</option>
              <option value="warning">Warning</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div className="space-y-2.5">
            {auditLogs
              .filter((l) => severityFilter === 'all' || l.severity === severityFilter)
              .map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5 text-xs dark:border-white/10"
                >
                  <div className="flex items-center gap-2.5">
                    <Badge
                      tone={
                        log.severity === 'critical'
                          ? 'rose'
                          : log.severity === 'warning'
                          ? 'amber'
                          : 'blue'
                      }
                    >
                      {log.severity}
                    </Badge>
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">
                        {log.actorName} ({log.actorRole})
                      </span>{' '}
                      — {log.action} ·{' '}
                      <span className="font-mono text-electric-600 dark:text-neon-400">
                        {log.target}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500">{log.timestamp}</span>
                </div>
              ))}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
