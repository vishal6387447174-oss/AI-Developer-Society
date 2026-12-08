import React, { useState } from 'react';
import { cn } from '@/utils/cn';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className,
  fallbackLabel,
  ...rest
}) => {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    const label = fallbackLabel || alt || 'ADS Visual';
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950 text-white/80',
          className
        )}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(59,130,246,0.45), transparent 50%), radial-gradient(circle at 80% 75%, rgba(34,211,238,0.35), transparent 50%)',
          }}
        />
        <span className="relative z-10 px-3 text-center font-heading text-xs font-semibold uppercase tracking-wider text-slate-300">
          {label.slice(0, 32)}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className={cn('object-cover', className)}
      {...rest}
    />
  );
};
