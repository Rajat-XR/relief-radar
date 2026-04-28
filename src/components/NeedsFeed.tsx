import { Inbox, MoreVertical } from 'lucide-react';
import type { Need } from '../types';
import NeedCard from './NeedCard';

interface NeedsFeedProps {
  needs: Need[];
  onAutoMatch: (need: Need) => void;
}

export default function NeedsFeed({ needs, onAutoMatch }: NeedsFeedProps) {
  const sorted = [...needs].sort((a, b) => {
    if (b.urgency_level !== a.urgency_level) return b.urgency_level - a.urgency_level;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  return (
    <div className="h-full flex flex-col bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-border-light)]">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--color-border-light)]">
        <h2 className="text-sm font-semibold text-[var(--color-text-heading)]">Active Needs</h2>
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-[var(--color-text-muted)]">{needs.length} items</span>
          <button className="p-1 rounded-md hover:bg-[var(--color-page-bg)] text-[var(--color-text-muted)] cursor-pointer">
            <MoreVertical size={14} />
          </button>
        </div>
      </div>

      {/* Feed */}
      {needs.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-center p-8 animate-fade-in">
          <div className="p-4 rounded-2xl bg-[var(--color-page-bg)] mb-4">
            <Inbox size={36} className="text-[var(--color-text-muted)]" />
          </div>
          <h3 className="text-base font-semibold text-[var(--color-text-body)] mb-1.5">No Active Needs</h3>
          <p className="text-sm text-[var(--color-text-muted)] max-w-[240px]">
            Click <span className="text-[var(--color-primary)] font-medium">"+ New Report"</span> to generate needs with AI.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-3 stagger">
          {sorted.map((need, i) => (
            <NeedCard key={need.id} need={need} onAutoMatch={onAutoMatch} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
