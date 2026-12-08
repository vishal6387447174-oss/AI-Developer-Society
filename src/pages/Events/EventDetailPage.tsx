import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { ErrorState } from '@/components/ui/StateViews';
import { formatDate } from '@/utils/cn';

const regSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email required'),
  department: z.string().min(2, 'Department is required'),
});

type RegFormValues = z.infer<typeof regSchema>;

export const EventDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const {
    events,
    currentUser,
    eventRegistrations,
    registerForEvent,
    cancelEventRegistration,
  } = useEcosystem();

  const event = events.find((e) => e.slug === slug);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegFormValues>({
    resolver: zodResolver(regSchema),
    defaultValues: {
      name: currentUser?.fullName ?? '',
      email: currentUser?.email ?? '',
      department: currentUser?.department ?? '',
    },
  });

  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <ErrorState
          title="Event not found"
          description="We could not locate the requested event record."
        />
        <div className="mt-6 text-center">
          <Link to="/events">
            <Button variant="primary">Browse All Events</Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeEmail = currentUser?.email ?? 'guest@ads.demo';
  const registered = eventRegistrations.some(
    (r) => r.eventId === event.id && r.userEmail === activeEmail && r.status !== 'Cancelled'
  );

  const relatedEvents = events
    .filter((e) => e.id !== event.id && e.status !== 'Archived')
    .slice(0, 2);

  const onSubmit = (values: RegFormValues) => {
    registerForEvent(event.id, values);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Link
        to="/events"
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Events
      </Link>

      {/* Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
        <SmartImage
          src={event.banner}
          alt={event.title}
          fallbackLabel={event.title}
          className="h-64 w-full sm:h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent p-6 sm:p-10 flex flex-col justify-end">
          <div className="mb-3 flex flex-wrap gap-2">
            <Badge tone="cyan">{event.category}</Badge>
            <Badge tone="blue">{event.mode}</Badge>
            <Badge tone={event.registrationOpen ? 'emerald' : 'neutral'}>
              {event.registrationOpen ? 'Registration Open' : 'Registration Closed'}
            </Badge>
          </div>
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            {event.title}
          </h1>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Details */}
        <div className="space-y-8 lg:col-span-8">
          <section className="glass-card p-6">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Event Overview
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {event.description}
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 dark:border-white/10 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <Calendar className="h-4 w-4 text-electric-500 dark:text-neon-400" />
                <span>{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <Clock className="h-4 w-4 text-electric-500 dark:text-neon-400" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <MapPin className="h-4 w-4 text-electric-500 dark:text-neon-400" />
                <span>{event.venue}</span>
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="glass-card p-6">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Event Schedule
            </h2>
            <div className="mt-4 space-y-3">
              {event.schedule.map((slot, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between gap-1 rounded-xl border border-slate-200 p-3.5 dark:border-white/10 sm:flex-row sm:items-center"
                >
                  <span className="font-mono text-xs font-semibold text-electric-600 dark:text-neon-400">
                    {slot.time}
                  </span>
                  <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    {slot.activity}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Speakers & Organizers */}
          <section className="glass-card p-6">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Speakers & Organizers
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {event.speakers.map((sp) => (
                <div
                  key={sp.name}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-3.5 dark:border-white/10"
                >
                  <SmartImage
                    src={sp.avatar}
                    alt={sp.name}
                    fallbackLabel={sp.name}
                    className="h-12 w-12 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{sp.name}</p>
                    <p className="text-xs text-electric-600 dark:text-neon-400">{sp.role}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{sp.org}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Organized by: {event.organizers.join(' · ')}
            </p>
          </section>

          {/* Requirements & FAQ */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <section className="glass-card p-6">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Participation Requirements
              </h2>
              <ul className="mt-4 space-y-2.5">
                {event.requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-500" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="glass-card p-6">
              <h2 className="flex items-center gap-2 font-heading text-lg font-bold text-slate-900 dark:text-white">
                <HelpCircle className="h-5 w-5 text-electric-500 dark:text-neon-400" />
                Frequently Asked Questions
              </h2>
              <div className="mt-4 space-y-3">
                {event.faqs.length === 0 ? (
                  <p className="text-xs text-slate-500">No FAQs listed for this archive item.</p>
                ) : (
                  event.faqs.map((faq, idx) => (
                    <div key={idx}>
                      <p className="text-xs font-semibold text-slate-900 dark:text-white">
                        {faq.q}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{faq.a}</p>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Right Sidebar: Registration Form & Related */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="glass-card p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                Event Registration
              </h2>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Users className="h-3.5 w-3.5" />
                {event.registeredCount}/{event.capacity}
              </span>
            </div>

            {registered ? (
              <div className="space-y-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  ✓ Your registration is confirmed!
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Deadline to modify: {formatDate(event.registrationDeadline)}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => cancelEventRegistration(event.id)}
                >
                  Cancel Registration
                </Button>
              </div>
            ) : !event.registrationOpen ? (
              <div className="rounded-xl border border-slate-200 bg-slate-100 p-4 text-xs text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
                Registrations are closed for this event.
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Full Name
                  </label>
                  <input
                    {...register('name')}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    College Email
                  </label>
                  <input
                    {...register('email')}
                    placeholder="you@college.edu"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                    Department
                  </label>
                  <input
                    {...register('department')}
                    placeholder="e.g. Computer Science & AI"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                  />
                  {errors.department && (
                    <p className="mt-1 text-xs text-rose-500">{errors.department.message}</p>
                  )}
                </div>

                <Button type="submit" variant="primary" className="w-full">
                  Confirm Seat
                </Button>
              </form>
            )}
          </div>

          <div className="glass-card p-6">
            <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
              Related Events
            </h3>
            <div className="mt-3 space-y-3">
              {relatedEvents.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/events/${rel.slug}`}
                  className="block rounded-xl border border-slate-200 p-3 transition hover:border-electric-500 dark:border-white/10"
                >
                  <p className="text-xs font-bold text-slate-900 dark:text-white">{rel.title}</p>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {formatDate(rel.date)} · {rel.category}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
