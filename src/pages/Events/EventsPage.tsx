import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  Search,
  ChevronLeft,
  ChevronRight,
  List,
} from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SmartImage } from '@/components/ui/SmartImage';
import { EmptyState } from '@/components/ui/StateViews';
import { MotionTabs } from '@/components/ui/MotionTabs';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { formatDate } from '@/utils/cn';
import type { EventCategory, EventStatus } from '@/types';

const STATUS_TABS: ('All' | EventStatus)[] = ['All', 'Upcoming', 'Ongoing', 'Past'];
const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Hackathon',
  'Workshop',
  'Seminar',
  'Competition',
  'Technical Session',
];

export const EventsPage: React.FC = () => {
  const { events, eventRegistrations, currentUser, registerForEvent, cancelEventRegistration } =
    useEcosystem();
  const [statusFilter, setStatusFilter] = useState<'All' | EventStatus>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | EventCategory>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');
  const [calMonth, setCalMonth] = useState(() => new Date(2026, 11, 1)); // Dec 2026

  const visibleEvents = events.filter((e) => {
    if (e.status === 'Archived') return false;
    if (statusFilter !== 'All' && e.status !== statusFilter) return false;
    if (categoryFilter !== 'All' && e.category !== categoryFilter) return false;
    if (
      query &&
      !e.title.toLowerCase().includes(query.toLowerCase()) &&
      !e.shortDescription.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const isRegistered = (eventId: string) => {
    const email = currentUser?.email ?? 'guest@ads.demo';
    return eventRegistrations.some(
      (r) => r.eventId === eventId && r.userEmail === email && r.status !== 'Cancelled'
    );
  };

  // Monthly calendar math
  const year = calMonth.getFullYear();
  const month = calMonth.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarCells = Array.from({ length: firstDayOfWeek + daysInMonth }, (_, idx) =>
    idx < firstDayOfWeek ? null : idx - firstDayOfWeek + 1
  );

  const monthLabel = calMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Badge tone="violet" className="mb-3">
            Events & Hackathon Management
          </Badge>
          <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
            Society Events & Calendar
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Browse upcoming hackathons, hands-on workshops, seminars, and CTFs. Register in one
            click or inspect the monthly schedule.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <List className="h-4 w-4" />
            Cards View
          </Button>
          <Button
            variant={viewMode === 'calendar' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setViewMode('calendar')}
          >
            <CalendarIcon className="h-4 w-4" />
            Monthly Calendar
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-navy-900/60">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <MotionTabs
            options={STATUS_TABS}
            value={statusFilter}
            onChange={setStatusFilter}
            layoutId="events-status-pill"
          />

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events..."
              aria-label="Search events"
              className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs text-slate-900 focus:border-electric-500 focus:outline-none dark:border-white/10 dark:bg-navy-950 dark:text-white"
            />
          </div>
        </div>

        <div className="border-t border-slate-200 pt-3 dark:border-white/10">
          <MotionTabs
            options={CATEGORIES}
            value={categoryFilter}
            onChange={setCategoryFilter}
            layoutId="events-category-pill"
          />
        </div>
      </div>

      {viewMode === 'calendar' ? (
        <section className="glass-card p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              {monthLabel}
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                aria-label="Previous month"
                onClick={() => setCalMonth(new Date(year, month - 1, 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                aria-label="Next month"
                onClick={() => setCalMonth(new Date(year, month + 1, 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {calendarCells.map((day, idx) => {
              if (!day) {
                return <div key={`empty-${idx}`} className="min-h-[84px] rounded-xl bg-transparent" />;
              }
              const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayEvents = events.filter((e) => e.date === iso && e.status !== 'Archived');

              return (
                <div
                  key={iso}
                  className="min-h-[92px] rounded-xl border border-slate-200/80 bg-white/60 p-2 text-left dark:border-white/10 dark:bg-navy-950/60"
                >
                  <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-400">
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {dayEvents.map((ev) => (
                      <Link
                        key={ev.id}
                        to={`/events/${ev.slug}`}
                        className="block truncate rounded-md bg-electric-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-electric-700 hover:bg-electric-500/30 dark:text-neon-400"
                      >
                        {ev.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : visibleEvents.length === 0 ? (
        <EmptyState
          title="No events match your filters"
          description="Try switching status or category filters to view upcoming and past ADS sessions."
          actionLabel="Reset Filters"
          onAction={() => {
            setStatusFilter('All');
            setCategoryFilter('All');
            setQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleEvents.map((evt) => {
            const registered = isRegistered(evt.id);
            return (
              <SpotlightCard as="article" key={evt.id} className="flex flex-col overflow-hidden">
                <div className="relative h-48 overflow-hidden">
                  <SmartImage
                    src={evt.banner}
                    alt={evt.title}
                    fallbackLabel={evt.category}
                    className="h-full w-full"
                  />
                  <div className="absolute left-3 top-3 flex gap-2">
                    <Badge tone="cyan">{evt.category}</Badge>
                    <Badge
                      tone={
                        evt.status === 'Ongoing'
                          ? 'emerald'
                          : evt.status === 'Upcoming'
                          ? 'blue'
                          : 'neutral'
                      }
                    >
                      {evt.status}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {evt.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {evt.shortDescription}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-3.5 w-3.5 text-electric-500 dark:text-neon-400" />
                      <span>
                        {formatDate(evt.date)} · Deadline {formatDate(evt.registrationDeadline)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-electric-500 dark:text-neon-400" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-electric-500 dark:text-neon-400" />
                      <span className="truncate">{evt.venue}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-white/10">
                    <Link to={`/events/${evt.slug}`}>
                      <Button variant="outline" size="sm">
                        Full Details
                      </Button>
                    </Link>
                    {registered ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => cancelEventRegistration(evt.id)}
                      >
                        Registered (Cancel)
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={!evt.registrationOpen}
                        onClick={() => registerForEvent(evt.id)}
                      >
                        {evt.registrationOpen ? 'Register Now' : 'Closed'}
                      </Button>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
