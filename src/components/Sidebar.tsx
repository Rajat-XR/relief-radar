import {
  LayoutDashboard, Map, FileText, Package, Users, Send,
  BarChart3, Settings, HelpCircle, MessageSquare
} from 'lucide-react';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Overview', id: 'overview' },
  { icon: Map, label: 'Map', id: 'map' },
  { icon: FileText, label: 'Reports', id: 'reports' },
  { icon: Package, label: 'Resources', id: 'resources' },
  { icon: Users, label: 'Volunteers', id: 'volunteers' },
  { icon: Send, label: 'Deployments', id: 'deployments' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

const BOTTOM_ITEMS = [
  { icon: HelpCircle, label: 'Help & Support', id: 'help' },
  { icon: MessageSquare, label: 'Feedback', id: 'feedback' },
];

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onSettingsClick: () => void;
}

export default function Sidebar({ activeTab, onTabChange, onSettingsClick }: SidebarProps) {
  const handleClick = (id: string) => {
    if (id === 'settings') {
      onSettingsClick();
    } else {
      onTabChange(id);
    }
  };

  return (
    <aside className="w-[220px] shrink-0 h-full bg-[var(--color-sidebar-bg)] border-r border-[var(--color-border)] flex flex-col">
      {/* Logo */}
      <div className="px-5 py-4 flex items-center gap-3 border-b border-[var(--color-border-light)]">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-orange-500 flex items-center justify-center shadow-md shadow-[var(--color-primary)]/20">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
            <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.4" />
            <circle cx="12" cy="12" r="2" />
            <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.4" />
            <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-base font-bold text-[var(--color-text-heading)]">Relief Radar</span>
          </div>
          <p className="text-[10px] text-[var(--color-text-muted)] -mt-0.5">Smart Resource Allocation</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 cursor-pointer
                ${isActive
                  ? 'bg-[var(--color-primary-light)] text-[var(--color-primary)] shadow-sm'
                  : 'text-[var(--color-text-muted)] hover:bg-[var(--color-page-bg)] hover:text-[var(--color-text-body)]'
                }
              `}
            >
              <item.icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 border-t border-[var(--color-border-light)] space-y-1">
        {BOTTOM_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => handleClick(item.id)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-[var(--color-text-muted)] hover:bg-[var(--color-page-bg)] hover:text-[var(--color-text-body)] transition-all duration-200 cursor-pointer"
          >
            <item.icon size={18} strokeWidth={1.8} />
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
