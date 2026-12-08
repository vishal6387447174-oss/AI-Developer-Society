import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  Calendar,
  Users,
  Search,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/utils/cn';

const applicationSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  collegeEmail: z.string().email('Valid college email is required'),
  studentId: z.string().min(3, 'Student ID is required'),
  department: z.string().min(2, 'Department is required'),
  year: z.string().min(1, 'Academic year is required'),
  preferredDomain: z.string().min(2, 'Please choose a preferred domain'),
  skills: z.string().min(2, 'List at least 1 technical skill'),
  experience: z.string().min(10, 'Briefly describe your experience (min 10 chars)'),
  portfolioUrl: z.string().optional(),
  githubUrl: z.string().url('Enter a valid GitHub profile URL (https://...)'),
  linkedinUrl: z.string().optional(),
  motivation: z.string().min(20, 'Share your motivation (min 20 chars)'),
  workSamples: z.string().optional(),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

const SELECTION_STAGES = [
  '1. Online Application',
  '2. Portfolio & GitHub Review',
  '3. Shortlisting & Domain Task',
  '4. 1-on-1 Technical Conversation',
  '5. Cohort Induction',
];

export const RecruitmentPage: React.FC = () => {
  const {
    recruitmentOpenings,
    recruitmentApplications,
    submitRecruitmentApplication,
    domains,
    currentUser,
  } = useEcosystem();

  const [lookupQuery, setLookupQuery] = useState(currentUser?.email ?? '');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      fullName: currentUser?.fullName ?? '',
      collegeEmail: currentUser?.email ?? '',
      studentId: currentUser?.studentId ?? '',
      department: currentUser?.department ?? '',
      year: currentUser?.academicYear ?? '2nd Year',
      preferredDomain: domains[0]?.name ?? 'Artificial Intelligence',
    },
  });

  const onSubmit = (data: ApplicationFormValues) => {
    submitRecruitmentApplication(data);
    setSubmittedSuccess(true);
    setLookupQuery(data.collegeEmail);
    reset();
  };

  // Only reveal matching application status when user searches their own email/student ID or is logged in
  const matchedApps = lookupQuery.trim()
    ? recruitmentApplications.filter(
        (a) =>
          a.collegeEmail.toLowerCase() === lookupQuery.trim().toLowerCase() ||
          a.studentId.toLowerCase() === lookupQuery.trim().toLowerCase()
      )
    : [];

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6">
      {/* Header */}
      <div className="max-w-3xl">
        <Badge tone="cyan" className="mb-3">
          Recruitment Portal · Spring 2027 Cohort
        </Badge>
        <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
          Join AI Developer Society
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          Explore open contributor and coordinator roles across our technical guilds. Submit your
          application and track your review progress in real time.
        </p>
      </div>

      {/* Selection Process */}
      <section className="glass-card p-6">
        <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
          Selection Process
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5">
          {SELECTION_STAGES.map((stage) => (
            <div
              key={stage}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs font-semibold text-slate-800 dark:border-white/10 dark:bg-navy-950/60 dark:text-slate-200"
            >
              {stage}
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="space-y-6">
        <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
          Open Positions
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {recruitmentOpenings.map((open) => (
            <article key={open.id} className="glass-card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge tone="blue" className="mb-2">
                    {open.domain}
                  </Badge>
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    {open.title}
                  </h3>
                </div>
                <Badge tone="emerald">{open.openSpots} spots</Badge>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Eligibility
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {open.eligibility.map((e, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-electric-500" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Responsibilities
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {open.responsibilities.map((r, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-neon-400" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  Deadline: {formatDate(open.deadline)}
                </span>
                <a
                  href="#apply-form"
                  className="font-semibold text-electric-600 hover:underline dark:text-neon-400"
                >
                  Apply Now ↓
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Application Form & Status Checker */}
      <div id="apply-form" className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <section className="glass-card p-6 sm:p-8 lg:col-span-8">
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            Membership Application Form
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Student application data is protected and accessible only to authorized review leads.
          </p>

          {submittedSuccess && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
              Application received! You can inspect your status anytime in the Application Tracker
              panel on the right.
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Full Name *
              </label>
              <input
                {...register('fullName')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-rose-500">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                College Email *
              </label>
              <input
                {...register('collegeEmail')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.collegeEmail && (
                <p className="mt-1 text-xs text-rose-500">{errors.collegeEmail.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Student ID *
              </label>
              <input
                {...register('studentId')}
                placeholder="e.g. ADS-2026-0412"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.studentId && (
                <p className="mt-1 text-xs text-rose-500">{errors.studentId.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Department *
              </label>
              <input
                {...register('department')}
                placeholder="e.g. Computer Science"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.department && (
                <p className="mt-1 text-xs text-rose-500">{errors.department.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Academic Year *
              </label>
              <select
                {...register('year')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Preferred Domain *
              </label>
              <select
                {...register('preferredDomain')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              >
                {domains.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Technical Skills *
              </label>
              <input
                {...register('skills')}
                placeholder="e.g. Python, React, TypeScript, PyTorch, Figma"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.skills && (
                <p className="mt-1 text-xs text-rose-500">{errors.skills.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                GitHub URL *
              </label>
              <input
                {...register('githubUrl')}
                placeholder="https://github.com/username"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.githubUrl && (
                <p className="mt-1 text-xs text-rose-500">{errors.githubUrl.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                LinkedIn URL
              </label>
              <input
                {...register('linkedinUrl')}
                placeholder="https://linkedin.com/in/username"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Portfolio URL
              </label>
              <input
                {...register('portfolioUrl')}
                placeholder="https://yourportfolio.dev"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Relevant Work Samples
              </label>
              <input
                {...register('workSamples')}
                placeholder="Links to repos, demos, or design files"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Prior Projects / Experience *
              </label>
              <textarea
                rows={3}
                {...register('experience')}
                placeholder="Describe technical projects, hackathons, or coursework you have built..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.experience && (
                <p className="mt-1 text-xs text-rose-500">{errors.experience.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Motivation to Join ADS *
              </label>
              <textarea
                rows={3}
                {...register('motivation')}
                placeholder="What do you hope to learn, build, and contribute to the society?"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.motivation && (
                <p className="mt-1 text-xs text-rose-500">{errors.motivation.message}</p>
              )}
            </div>

            <div className="sm:col-span-2 pt-2">
              <Button type="submit" variant="primary" size="lg">
                Submit Application
              </Button>
            </div>
          </form>
        </section>

        {/* Application Status Tracker */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="glass-card p-6">
            <div className="mb-3 flex items-center gap-2">
              <Lock className="h-4 w-4 text-electric-500 dark:text-neon-400" />
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Check Application Status
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enter your exact college email or Student ID (e.g.,{' '}
              <code className="text-electric-600 dark:text-neon-400">student@ads.demo</code>) to
              check your status privately.
            </p>

            <div className="relative mt-4">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="College email or Student ID"
                aria-label="Lookup application status"
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
            </div>

            <div className="mt-4 space-y-3">
              {matchedApps.length === 0 ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  No matching application found for that exact identifier.
                </p>
              ) : (
                matchedApps.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-xl border border-slate-200 p-3.5 dark:border-white/10"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {app.preferredDomain}
                      </span>
                      <Badge
                        tone={
                          app.status === 'Selected'
                            ? 'emerald'
                            : app.status === 'Rejected'
                            ? 'rose'
                            : 'cyan'
                        }
                      >
                        {app.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      Applicant: {app.fullName} · Submitted {app.submittedAt}
                    </p>
                    {app.interviewDate && (
                      <p className="mt-2 rounded-lg bg-electric-500/10 px-2.5 py-1.5 text-[11px] font-medium text-electric-700 dark:text-neon-400">
                        Interview Scheduled: {app.interviewDate}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
              <Users className="h-4 w-4 text-electric-500" />
              Recruitment Announcements
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Shortlisted candidates receive interview slots directly inside their status tracker
              and Student Dashboard notifications.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
