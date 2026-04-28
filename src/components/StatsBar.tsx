import { Activity, AlertTriangle, Users, TrendingUp } from 'lucide-react';
import type { Need, Volunteer } from '../types';
import Sparkline from './Sparkline';

interface StatsBarProps {
  needs: Need[];
  volunteers: Volunteer[];
}

export default function StatsBar({ needs, volunteers }: StatsBarProps) {
  const totalNeeds = needs.length;
  const criticalCount = needs.filter(n => n.urgency_level >= 4).length;
  const availableVolunteers = volunteers.filter(v => v.status === 'Available').length;
  const deployedVolunteers = volunteers.filter(v => v.status === 'Deployed').length;

  const stats = [
    {
      label: 'Total Needs',
      value: totalNeeds,
      icon: Activity,
      color: '#3b82f6',
      bgColor: 'var(--tint-indigo)',
      sparkData: [1, 3, 2, 4, 3, 5, 4, totalNeeds],
    },
    {
      label: 'Critical',
      value: criticalCount,
      icon: AlertTriangle,
      color: '#ef4444',
      bgColor: 'var(--tint-red)',
      sparkData: [0, 1, 2, 1, 3, 2, 3, criticalCount],
    },
    {
      label: 'Volunteers Ready',
      value: availableVolunteers,
      icon: Users,
      color: '#22c55e',
      bgColor: 'var(--tint-green)',
      sparkData: [4, 5, 6, 5, 7, 6, 8, availableVolunteers],
    },
    {
      label: 'Deployed',
      value: deployedVolunteers,
      icon: TrendingUp,
      color: '#8b5cf6',
      bgColor: 'var(--tint-indigo)',
      sparkData: [0, 1, 1, 2, 2, 3, 2, deployedVolunteers],
    },
  ];

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 px-6 py-4">
      {stats.map(stat => (
        <div
          key={stat.label}
          className="bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-border-light)] px-5 py-4 flex items-center justify-between hover:shadow-md hover:shadow-black/5 transition-all duration-300"
        >
          <div className="flex items-center gap-3.5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: stat.bgColor }}
            >
              <stat.icon size={20} style={{ color: stat.color }} />
            </div>
            <div>
              <div className="text-2xl font-bold text-[var(--color-text-heading)]">{stat.value}</div>
              <div className="text-[11px] text-[var(--color-text-muted)] font-medium">{stat.label}</div>
            </div>
          </div>
          <Sparkline data={stat.sparkData} color={stat.color} width={72} height={28} />
        </div>
      ))}
    </div>
  );
}
