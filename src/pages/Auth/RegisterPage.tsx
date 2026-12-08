import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { UserPlus, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';

const registerSchema = z
  .object({
    fullName: z.string().min(2, 'Full name is required'),
    email: z.string().email('Enter a valid college email'),
    studentId: z.string().min(3, 'Student ID is required'),
    department: z.string().min(2, 'Department is required'),
    academicYear: z.string().min(1, 'Academic year is required'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    acceptTerms: z.literal(true, {
      errorMap: () => ({ message: 'You must accept the terms & society code of conduct' }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const { websiteConfig, registerStudentAccount } = useEcosystem();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { academicYear: '2nd Year (B.Tech)' },
  });

  const onSubmit = (data: RegisterFormValues) => {
    setServerError(null);
    const result = registerStudentAccount({
      fullName: data.fullName,
      email: data.email,
      studentId: data.studentId,
      department: data.department,
      academicYear: data.academicYear,
    });
    if (!result.ok) {
      setServerError(result.error ?? 'Could not create account.');
      return;
    }
    navigate('/dashboard/student');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-grid-pattern bg-[size:44px_44px] px-4 py-12">
      <div className="w-full max-w-lg space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-600 hover:underline dark:text-neon-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Site
        </Link>

        <div className="glass-card p-6 sm:p-8">
          <div className="mb-6 text-center">
            <div className="mb-3 flex justify-center">
              <BrandLogo
                shortName={websiteConfig.shortName}
                societyName={websiteConfig.societyName}
              />
            </div>
            <h1 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
              Student Account Registration
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Public sign-up creates a standard Student Member profile only.
            </p>
          </div>

          {serverError && (
            <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-400">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Full Name *
              </label>
              <input
                {...register('fullName')}
                placeholder="e.g. Priya Deshmukh"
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
                type="email"
                {...register('email')}
                placeholder="priya@college.edu"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Student ID *
              </label>
              <input
                {...register('studentId')}
                placeholder="ADS-2026-0512"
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
                placeholder="Computer Science"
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
                {...register('academicYear')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              >
                <option value="1st Year (B.Tech)">1st Year (B.Tech)</option>
                <option value="2nd Year (B.Tech)">2nd Year (B.Tech)</option>
                <option value="3rd Year (B.Tech)">3rd Year (B.Tech)</option>
                <option value="4th Year (B.Tech)">4th Year (B.Tech)</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  {...register('password')}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-3 pr-9 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label="Toggle password visibility"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-500">{errors.password.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Confirm Password *
              </label>
              <input
                type={showPass ? 'text' : 'password'}
                {...register('confirmPassword')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-rose-500">{errors.confirmPassword.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300">
                <input type="checkbox" {...register('acceptTerms')} className="mt-0.5 rounded" />
                <span>
                  I agree to the AI Developer Society code of conduct and understand this demo stores
                  profile state locally without a live backend database.
                </span>
              </label>
              {errors.acceptTerms && (
                <p className="mt-1 text-xs text-rose-500">{errors.acceptTerms.message}</p>
              )}
            </div>

            <div className="sm:col-span-2 pt-2">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                <UserPlus className="h-4 w-4" />
                Create Student Account
              </Button>
            </div>
          </form>

          <p className="mt-5 text-center text-xs text-slate-600 dark:text-slate-400">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-semibold text-electric-600 hover:underline dark:text-neon-400"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
