import React from 'react';
import {
  Cpu,
  BrainCircuit,
  Globe,
  Smartphone,
  BarChart3,
  Bot,
  ShieldCheck,
  CloudCog,
  Palette,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  BrainCircuit,
  Globe,
  Smartphone,
  BarChart3,
  Bot,
  ShieldCheck,
  CloudCog,
  Palette,
};

export const DomainIcon: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'h-6 w-6',
}) => {
  const Icon = ICON_MAP[name] || Cpu;
  return <Icon className={className} />;
};
