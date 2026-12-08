import { motion } from 'framer-motion';
import { useEcosystem } from '@/context/EcosystemContext';
import { playUiTone } from '@/utils/soundFx';
import { cn } from '@/utils/cn';

interface MotionTabOption<T extends string> {
  id: T;
  label: string;
}

interface MotionTabsProps<T extends string> {
  options: readonly (T | MotionTabOption<T>)[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  className?: string;
}

export function MotionTabs<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  className,
}: MotionTabsProps<T>) {
  const { effectiveAnimationsEnabled, visitorPrefs } = useEcosystem();

  return (
    <div className={cn('flex flex-wrap gap-1.5', className)} role="tablist">
      {options.map((opt) => {
        const id = typeof opt === 'string' ? opt : opt.id;
        const label = typeof opt === 'string' ? opt : opt.label;
        const isActive = value === id;

        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              playUiTone('tap', visitorPrefs.soundEffectsEnabled);
              onChange(id);
            }}
            className={cn(
              'relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              isActive
                ? 'text-white'
                : 'border border-slate-200 text-slate-600 hover:border-electric-500/50 hover:text-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:text-white'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={effectiveAnimationsEnabled ? layoutId : undefined}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-0 rounded-full bg-accent-gradient shadow-sm"
              />
            )}
            <span className="relative z-10">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
