import type { Need, Volunteer } from '../types';
import MapView from './MapView';
import NeedsFeed from './NeedsFeed';
import StatsBar from './StatsBar';

interface DashboardProps {
  needs: Need[];
  volunteers: Volunteer[];
  onAutoMatch: (need: Need) => void;
  isDark: boolean;
}

export default function Dashboard({ needs, volunteers, onAutoMatch, isDark }: DashboardProps) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Stats */}
      <StatsBar needs={needs} volunteers={volunteers} />

      {/* Split View */}
      <div className="flex-1 flex flex-col lg:flex-row gap-4 px-6 pb-6 min-h-0">
        {/* Map — Left */}
        <div className="lg:w-[55%] h-[400px] lg:h-full">
          <MapView needs={needs} isDark={isDark} />
        </div>

        {/* Feed — Right */}
        <div className="lg:w-[45%] h-[600px] lg:h-full">
          <NeedsFeed needs={needs} onAutoMatch={onAutoMatch} />
        </div>
      </div>
    </div>
  );
}
