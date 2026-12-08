import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, LogIn, ShieldCheck, UserCheck, Sparkles, ArrowLeft } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
  rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const { websiteConfig, loginWithCredentials, loginDemoAccount, pushToast } = useEcosystem();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = (data: LoginFormValues) => {
    setAuthError(null);
    const result = loginWithCredentials(data.email, data.password);
    if (!result.ok) {
      setAuthError(result.error ?? 'Authentication failed.');
      return;
    }
    if (data.email.toLowerCase().includes('superadmin')) {
      navigate('/dashboard/superadmin');
    } else if (data.email.toLowerCase().includes('admin')) {
      navigate('/dashboard/admin');
    } else {
      navigate('/dashboard/student');
    }
  };

  const handleQuickDemo = (role: 'student' | 'admin' | 'superadmin') => {
    loginDemoAccount(role);
    if (role === 'superadmin') navigate('/dashboard/superadmin');
    else if (role === 'admin') navigate('/dashboard/admin');
    else navigate('/dashboard/student');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-grid-pattern bg-[size:44px_44px] px-4 py-12">
      <div className="w-full max-w-md space-y-6">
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
              Sign In to Ecosystem
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Frontend Milestone Demo Mode · Role-based simulation
            </p>
          </div>

          {authError && (
            <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-600 dark:text-rose-400">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                College Email
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="student@ads.demo"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  placeholder="Enter demo password (4+ chars)"
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-900 dark:border-white/10 dark:bg-navy-950 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-rose-500">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <input type="checkbox" {...register('rememberMe')} className="rounded" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-medium text-electric-600 hover:underline dark:text-neon-400"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" className="w-full" size="lg">
              <LogIn className="h-4 w-4" />
              Sign In
            </Button>
          </form>

          {/* Demo Role Switcher */}
          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Instant Demo Accounts
              </span>
              <Badge tone="amber">Prototype Only</Badge>
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('student')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-left text-xs transition hover:border-electric-500 dark:border-white/10 dark:bg-navy-950/70"
              >
                <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <UserCheck className="h-4 w-4 text-electric-500" />
                  Student Member (Aarav Sharma)
                </span>
                <span className="font-mono text-[10px] text-slate-400">student@ads.demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-left text-xs transition hover:border-neon-400 dark:border-white/10 dark:bg-navy-950/70"
              >
                <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-neon-400" />
                  Society Admin (Ananya Verma)
                </span>
                <span className="font-mono text-[10px] text-slate-400">admin@ads.demo</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('superadmin')}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-left text-xs transition hover:border-violet-500 dark:border-white/10 dark:bg-navy-950/70"
              >
                <span className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-violet-400" />
                  Super Admin (Rohan Kulkarni)
                </span>
                <span className="font-mono text-[10px] text-slate-400">superadmin@ads.demo</span>
              </button>
            </div>
            <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              Note: Demo sessions simulate role-based UI views locally. Real production security
              enforces server-side hashing, sessions, and RBAC.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-slate-600 dark:text-slate-400">
            New student?{' '}
            <Link
              to="/register"
              className="font-semibold text-electric-600 hover:underline dark:text-neon-400"
            >
              Create a Student Account
            </Link>
          </p>
        </div>
      </div>

      <Modal
        isOpen={forgotOpen}
        onClose={() => setForgotOpen(false)}
        title="Reset Password (Demo Flow)"
        subtitle="In production, a time-limited reset token is sent via verified university email."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            pushToast(
              'Reset link simulated',
              `If ${resetEmail} exists, a secure reset link would be dispatched by the backend.`,
              'info'
            );
            setForgotOpen(false);
            setResetEmail('');
          }}
          className="space-y-4"
        >
          <input
            type="email"
            required
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            placeholder="Enter your college email"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-navy-950 dark:text-white"
          />
          <Button type="submit" variant="primary" className="w-full">
            Send Demo Reset Link
          </Button>
        </form>
      </Modal>
    </div>
  );
};
