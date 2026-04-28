import { X, UserCheck, Zap, Star, ChevronRight } from 'lucide-react';
import type { Need, MatchResult } from '../types';

interface VolunteerMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  need: Need | null;
  matches: MatchResult[];
  onDeploy: (volunteerId: string) => void;
}

function getInitials(name: string): string {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

const AVATAR_COLORS = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-red-500',
  'from-pink-500 to-rose-600',
  'from-violet-500 to-purple-600',
  'from-amber-500 to-yellow-600',
];

function getAvatarColor(name: string): string {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

export default function VolunteerMatchModal({ isOpen, onClose, need, matches, onDeploy }: VolunteerMatchModalProps) {
  if (!isOpen || !need) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-[var(--color-card-bg)] rounded-2xl p-6 w-full max-w-lg animate-scale-in shadow-2xl shadow-black/10 border border-[var(--color-border-light)]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[var(--color-tint-indigo)]">
              <Zap size={20} className="text-[var(--color-primary)]" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-[var(--color-text-heading)]">Smart Match</h2>
              <p className="text-[11px] text-[var(--color-text-muted)]">AI-powered volunteer matching</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer">
            <X size={18} className="text-[var(--color-text-muted)]" />
          </button>
        </div>

        {/* Need Context */}
        <div className="bg-[var(--color-page-bg)] rounded-xl p-3.5 mb-5 border border-[var(--color-border-light)]">
          <div className="text-[10px] text-[var(--color-text-muted)] mb-1 uppercase tracking-wider font-medium">Matching for</div>
          <div className="text-sm font-medium text-[var(--color-text-heading)]">{need.title}</div>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {need.required_skills.map(skill => (
              <span key={skill} className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-[var(--color-tint-indigo)] text-[var(--color-primary)] border border-[var(--color-tint-indigo-border)]">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Matches */}
        {matches.length === 0 ? (
          <div className="text-center py-8">
            <div className="p-3 rounded-2xl bg-[var(--color-page-bg)] inline-block mb-3">
              <UserCheck size={32} className="text-[var(--color-text-muted)]" />
            </div>
            <p className="text-sm text-[var(--color-text-body)]">No available volunteers match the required skills.</p>
            <p className="text-xs text-[var(--color-text-muted)] mt-1">Try adjusting skills or check volunteer availability.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {matches.map((match, idx) => (
              <div
                key={match.volunteer.id}
                className="bg-[var(--color-page-bg)] rounded-xl p-4 border border-[var(--color-border-light)] hover:border-[var(--color-border)] transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getAvatarColor(match.volunteer.name)} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                      {getInitials(match.volunteer.name)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[var(--color-text-heading)]">{match.volunteer.name}</span>
                        {idx === 0 && (
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[var(--color-tint-amber)] border border-[var(--color-tint-amber-border)]">
                            <Star size={10} className="text-amber-500 fill-amber-500" />
                            <span className="text-[9px] font-bold text-amber-500">BEST</span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {match.volunteer.skills.map(skill => {
                          const isMatched = match.matchedSkills.includes(skill);
                          return (
                            <span
                              key={skill}
                              className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                                isMatched
                                  ? 'bg-[var(--color-tint-green)] text-green-500 border border-[var(--color-tint-green-border)]'
                                  : 'bg-[var(--color-badge-gray)] text-[var(--color-text-muted)] border border-[var(--color-border-light)]'
                              }`}
                            >
                              {isMatched && '✓ '}{skill}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-lg font-bold text-[var(--color-text-heading)]">{match.matchScore}%</div>
                      <div className="text-[10px] text-[var(--color-text-muted)] uppercase">Match</div>
                    </div>
                    <button
                      onClick={() => onDeploy(match.volunteer.id)}
                      className="flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold bg-[var(--color-tint-green)] text-green-500 hover:bg-[var(--color-primary-light)] border border-[var(--color-tint-green-border)] hover:border-[var(--color-primary)] transition-all duration-200 cursor-pointer"
                    >
                      Deploy<ChevronRight size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-[11px] text-[var(--color-text-muted)] text-center mt-4">
          Matching based on skill overlap • {matches.length} volunteer{matches.length !== 1 ? 's' : ''} found
        </p>
      </div>
    </div>
  );
}
