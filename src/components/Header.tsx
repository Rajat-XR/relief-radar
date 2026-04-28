import { Search, Plus, Bell, Sun, Moon, AlertTriangle, Zap, CheckCircle2, Sparkles } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';

interface HeaderProps {
  onNewReport: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export default function Header({ onNewReport, isDark, onToggleTheme }: HeaderProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const [showNotifs, setShowNotifs] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  return (
    <header className="h-[60px] shrink-0 bg-[var(--color-sidebar-bg)] border-b border-[var(--color-border)] flex items-center justify-between px-6 gap-4">
      {/* Left: Gemma 4 Badge */}
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--color-page-bg)] border border-[var(--color-border-light)] shrink-0">
        <Sparkles size={12} className="text-[var(--color-primary)]" />
        <span className="text-[10px] font-semibold text-[var(--color-text-muted)] tracking-wide">Powered by <span className="text-[var(--color-primary)]">Gemma 4</span></span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
          <input
            ref={searchRef}
            type="text"
            placeholder="Search needs, locations, or resources..."
            className="w-full pl-10 pr-16 py-2.5 bg-[var(--color-page-bg)] border border-[var(--color-border-light)] rounded-xl text-sm text-[var(--color-text-body)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10 transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[var(--color-sidebar-bg)] border border-[var(--color-border)] text-[10px] text-[var(--color-text-muted)] font-medium">
            ⌘K
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onNewReport}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] shadow-md shadow-[var(--color-primary)]/20 hover:shadow-lg hover:shadow-[var(--color-primary)]/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
        >
          <Plus size={16} strokeWidth={2.5} />
          New Report
        </button>

        <button
          onClick={onToggleTheme}
          className="p-2.5 rounded-xl hover:bg-[var(--color-page-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text-body)] transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2.5 rounded-xl hover:bg-[var(--color-page-bg)] text-[var(--color-text-muted)] hover:text-[var(--color-text-body)] transition-colors cursor-pointer"
          >
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[var(--color-urgency-5)] rounded-full border-2 border-[var(--color-sidebar-bg)]" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-3 w-80 bg-[var(--color-card-bg)] rounded-xl border border-[var(--color-border)] shadow-xl shadow-black/10 z-50 animate-fade-in origin-top-right overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-[var(--color-border-light)] flex items-center justify-between bg-[var(--color-page-bg)]/50">
                <h3 className="text-sm font-bold text-[var(--color-text-heading)]">Notifications</h3>
                <button 
                  onClick={() => setShowNotifs(false)}
                  className="text-[11px] text-[var(--color-primary)] font-medium hover:underline cursor-pointer"
                >
                  Mark all as read
                </button>
              </div>
              
              <div className="max-h-[320px] overflow-y-auto">
                <div className="px-4 py-3 border-b border-[var(--color-border-light)] hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer flex gap-3">
                  <div className="shrink-0 mt-0.5 p-1.5 bg-[var(--color-tint-red)] rounded-lg">
                    <AlertTriangle size={14} className="text-red-500" />
                  </div>
                  <div>
                    <p className="text-[13px] text-[var(--color-text-heading)] font-medium leading-tight mb-1">Critical Medical Need</p>
                    <p className="text-[11px] text-[var(--color-text-muted)] line-clamp-2 leading-relaxed">Auto-detected 5 medical kits required immediately at MG Road.</p>
                    <p className="text-[10px] text-[var(--color-text-faint)] mt-1.5 font-medium">Just now</p>
                  </div>
                </div>

                <div className="px-4 py-3 border-b border-[var(--color-border-light)] hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer flex gap-3">
                  <div className="shrink-0 mt-0.5 p-1.5 bg-[var(--color-tint-green)] rounded-lg">
                    <Zap size={14} className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-[13px] text-[var(--color-text-heading)] font-medium leading-tight mb-1">Smart Match Successful</p>
                    <p className="text-[11px] text-[var(--color-text-muted)] line-clamp-2 leading-relaxed">Volunteer Dr. Rajeev matched to Medical request in Sector 4.</p>
                    <p className="text-[10px] text-[var(--color-text-faint)] mt-1.5 font-medium">12m ago</p>
                  </div>
                </div>

                <div className="px-4 py-3 hover:bg-[var(--color-page-bg)] transition-colors cursor-pointer flex gap-3">
                  <div className="shrink-0 mt-0.5 p-1.5 bg-[var(--color-tint-indigo)] rounded-lg">
                    <CheckCircle2 size={14} className="text-[var(--color-primary)]" />
                  </div>
                  <div>
                    <p className="text-[13px] text-[var(--color-text-heading)] font-medium leading-tight mb-1">System Online</p>
                    <p className="text-[11px] text-[var(--color-text-muted)] line-clamp-2 leading-relaxed">Relief Radar MVP deployment initialized successfully.</p>
                    <p className="text-[10px] text-[var(--color-text-faint)] mt-1.5 font-medium">1h ago</p>
                  </div>
                </div>
              </div>
              
              <div className="px-4 py-2.5 border-t border-[var(--color-border-light)] bg-[var(--color-page-bg)]/50 text-center">
                <button className="text-[11px] font-semibold text-[var(--color-text-body)] hover:text-[var(--color-primary)] transition-colors cursor-pointer w-full">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-orange-400 flex items-center justify-center text-white text-xs font-bold shadow-sm cursor-pointer">
          A
        </div>
      </div>
    </header>
  );
}
