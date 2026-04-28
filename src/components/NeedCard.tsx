import {
  HeartPulse, Truck, Utensils, Home, Radio, LifeBuoy,
  Droplets, Users, BookOpen, Wrench, MapPin, Clock, Zap, MoreVertical
} from 'lucide-react';
import type { Need } from '../types';

interface NeedCardProps {
  need: Need;
  onAutoMatch: (need: Need) => void;
  index: number;
}

const URGENCY_COLORS: Record<number, string> = {
  5: '#ef4444',
  4: '#f97316',
  3: '#eab308',
  2: '#3b82f6',
  1: '#22c55e',
};

const URGENCY_BG: Record<number, string> = {
  5: 'var(--tint-red)',
  4: 'var(--tint-amber)',
  3: 'var(--tint-amber)',
  2: 'var(--tint-indigo)',
  1: 'var(--tint-green)',
};

const URGENCY_LABELS: Record<number, string> = {
  5: 'CRITICAL',
  4: 'HIGH',
  3: 'MEDIUM',
  2: 'LOW',
  1: 'ROUTINE',
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'Medical': HeartPulse,
  'Logistics': Truck,
  'Food': Utensils,
  'Shelter': Home,
  'Communication': Radio,
  'Rescue': LifeBuoy,
  'Water': Droplets,
  'Counseling': Users,
  'Education': BookOpen,
  'Infrastructure': Wrench,
};

const CATEGORY_COLOR: Record<string, string> = {
  'Medical': '#ef4444',
  'Logistics': '#3b82f6',
  'Food': '#f97316',
  'Shelter': '#de7356',
  'Communication': '#06b6d4',
  'Rescue': '#ef4444',
  'Water': '#0ea5e9',
  'Counseling': '#ec4899',
  'Education': '#de7356',
  'Infrastructure': '#78716c',
};

const CATEGORY_BG: Record<string, string> = {
  'Medical': 'var(--tint-red)',
  'Logistics': 'var(--tint-indigo)',
  'Food': 'var(--tint-amber)',
  'Shelter': 'var(--tint-indigo)',
  'Communication': 'var(--tint-indigo)',
  'Rescue': 'var(--tint-red)',
  'Water': 'var(--tint-indigo)',
  'Counseling': 'var(--tint-red)',
  'Education': 'var(--tint-indigo)',
  'Infrastructure': 'var(--badge-gray)',
};

function timeAgo(timestamp: string): string {
  const now = Date.now();
  const then = new Date(timestamp).getTime();
  const diffMins = Math.floor((now - then) / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

export default function NeedCard({ need, onAutoMatch, index }: NeedCardProps) {
  const urgColor = URGENCY_COLORS[need.urgency_level] || '#3b82f6';
  const urgBg = URGENCY_BG[need.urgency_level] || '#eff6ff';
  const IconComp = CATEGORY_ICONS[need.category] || MapPin;
  const catColor = CATEGORY_COLOR[need.category] || '#6c63ff';
  const catBg = CATEGORY_BG[need.category] || '#f5f3ff';

  return (
    <div
      className="bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border-light)] p-4 hover:shadow-md hover:shadow-black/5 transition-all duration-300 group"
      style={{
        animationDelay: `${index * 50}ms`,
        borderLeft: `3px solid ${urgColor}`,
      }}
    >
      {/* Top Row */}
      <div className="flex items-start justify-between gap-3 mb-2.5">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: catBg, color: catColor }}
          >
            <IconComp size={18} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-[13px] font-semibold text-[var(--color-text-heading)] leading-tight">
              {need.title}
            </h3>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[11px] text-[var(--color-text-muted)]">{need.category}</span>
              <span className="text-[var(--color-text-faint)]">•</span>
              <div className="flex items-center gap-1 text-[11px] text-[var(--color-text-muted)]">
                <MapPin size={10} />
                {need.location_keyword}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span
            className="px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide"
            style={{ backgroundColor: urgBg, color: urgColor }}
          >
            {URGENCY_LABELS[need.urgency_level]}
          </span>
          <button className="p-1 rounded-md hover:bg-[var(--color-page-bg)] text-[var(--color-text-muted)] cursor-pointer transition-colors">
            <MoreVertical size={14} />
          </button>
        </div>
      </div>

      {/* Summary */}
      <p className="text-[12px] text-[var(--color-text-body)] leading-relaxed mb-3 line-clamp-2 ml-12">
        {need.summary}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-3 ml-12">
        {need.required_skills.map(skill => (
          <span
            key={skill}
            className="px-2.5 py-1 rounded-lg text-[10px] font-medium bg-[var(--color-page-bg)] text-[var(--color-text-body)] border border-[var(--color-border-light)]"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Bottom */}
      <div className="flex items-center justify-between ml-12">
        <div className="flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)]">
          <Clock size={11} />
          {timeAgo(need.timestamp)}
        </div>
        <button
          onClick={() => onAutoMatch(need)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] border border-transparent hover:border-[var(--color-primary)]/20 transition-all duration-200 cursor-pointer"
        >
          <Zap size={12} />
          Auto-Match
        </button>
      </div>
    </div>
  );
}
