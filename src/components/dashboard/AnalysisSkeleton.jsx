import GlassCard from '../common/GlassCard';

function SkeletonBlock({ className }) {
  return <div className={`skeleton-shimmer rounded-lg ${className}`} />;
}

export default function AnalysisSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <GlassCard key={i} className="p-4" hover={false}>
            <SkeletonBlock className="h-9 w-9 mb-3" />
            <SkeletonBlock className="h-3 w-20 mb-2" />
            <SkeletonBlock className="h-6 w-16" />
          </GlassCard>
        ))}
      </div>
      <GlassCard className="p-4 h-48" hover={false}>
        <SkeletonBlock className="h-full w-full" />
      </GlassCard>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <GlassCard className="p-4 h-52" hover={false}>
          <SkeletonBlock className="h-full w-full rounded-full" />
        </GlassCard>
        <GlassCard className="p-4 h-52" hover={false}>
          <SkeletonBlock className="h-full w-full" />
        </GlassCard>
      </div>
    </div>
  );
}
