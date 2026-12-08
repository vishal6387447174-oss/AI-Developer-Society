import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, MapPin, GraduationCap, Send, CheckCircle2 } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const contactSchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(15, 'Message must be at least 15 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const { websiteConfig, pushToast } = useEcosystem();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setSent(true);
    pushToast('Inquiry received (Demo)', `Thank you, ${data.name}. We have logged your message.`, 'success');
    reset();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <Badge tone="blue" className="mb-3">
          Get In Touch (Configurable Placeholders)
        </Badge>
        <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
          Contact & Collaboration Inquiries
        </h1>
        <p className="mt-2 text-base text-slate-600 dark:text-slate-400">
          Reach out for industry workshops, sponsorship partnerships, inter-college hackathons, or
          academic mentorship.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Contact Details */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="glass-card p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-electric-500/15 text-electric-600 dark:text-neon-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  Official Society Email
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {websiteConfig.contactEmail}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-electric-500/15 text-electric-600 dark:text-neon-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  Campus Address
                </h2>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  {websiteConfig.collegeAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-electric-500/15 text-electric-600 dark:text-neon-400">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  Faculty Coordinator
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                  {websiteConfig.facultyAdvisorName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {websiteConfig.facultyAdvisorEmail}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Form */}
        <section className="glass-card p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            Send a Message
          </h2>

          {sent && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
              <span>Your inquiry has been submitted successfully (Frontend Demo Confirmation).</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Name *
                </label>
                <input
                  {...register('name')}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-500">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Email *
                </label>
                <input
                  {...register('email')}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Subject *
              </label>
              <input
                {...register('subject')}
                placeholder="Workshop collaboration, sponsorship, or general inquiry"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-rose-500">{errors.subject.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Message *
              </label>
              <textarea
                rows={5}
                {...register('message')}
                placeholder="Tell us how we can collaborate..."
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-rose-500">{errors.message.message}</p>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg">
              <Send className="h-4 w-4" />
              Send Message
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
};
