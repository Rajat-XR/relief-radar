import { 
  FileText, Package, Users, Send, BarChart3, HelpCircle, MessageSquare, Settings 
} from 'lucide-react';

interface PlaceholderPageProps {
  tabId: string;
}

const TAB_DATA: Record<string, { title: string, description: string, icon: any }> = {
  reports: { title: 'Reports', description: 'View and export detailed field reports.', icon: FileText },
  resources: { title: 'Resource Management', description: 'Track inventory, kits, and physical assets.', icon: Package },
  volunteers: { title: 'Volunteer Directory', description: 'Manage volunteer profiles and availability.', icon: Users },
  deployments: { title: 'Active Deployments', description: 'Track ongoing missions and dispatched teams.', icon: Send },
  analytics: { title: 'Analytics', description: 'Insights and performance metrics for operations.', icon: BarChart3 },
  help: { title: 'Help & Support', description: 'Documentation and support resources.', icon: HelpCircle },
  feedback: { title: 'Feedback', description: 'Send us your thoughts to improve Relief Radar.', icon: MessageSquare },
  settings: { title: 'Settings', description: 'Configure application preferences and security.', icon: Settings },
};

export default function PlaceholderPage({ tabId }: PlaceholderPageProps) {
  const data = TAB_DATA[tabId] || { title: 'Coming Soon', description: 'This feature is under development.', icon: Package };
  const Icon = data.icon;

  return (
    <div className="h-full px-6 pb-6 pt-2">
      <div className="h-full bg-[var(--color-card-bg)] rounded-2xl border border-[var(--color-border-light)] flex flex-col items-center justify-center animate-fade-in text-center p-8">
        <div className="p-4 rounded-3xl bg-[var(--color-page-bg)] mb-5 shadow-sm border border-[var(--color-border-light)]">
          <Icon size={40} className="text-[var(--color-text-muted)]" />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-text-heading)] mb-2">{data.title}</h2>
        <p className="text-sm text-[var(--color-text-body)] max-w-sm leading-relaxed mb-6">
          {data.description} This module is currently disabled in the Relief Radar MVP version.
        </p>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-primary-light)] text-[var(--color-primary)] uppercase tracking-wide">
          Coming in V1.0
        </span>
      </div>
    </div>
  );
}
