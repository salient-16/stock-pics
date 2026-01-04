// app/photo/[id]/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Skeleton for image */}
          <div className="rounded-xl overflow-hidden glass h-[500px] bg-zinc-900 animate-pulse" />
          
          {/* Skeleton for details */}
          <div className="p-6 glass space-y-4">
            <div className="h-8 bg-zinc-800 rounded animate-pulse" />
            <div className="h-4 bg-zinc-800 rounded animate-pulse w-2/3" />
            
            <div className="space-y-3">
              <div className="h-12 bg-zinc-800 rounded animate-pulse" />
              <div className="h-12 bg-zinc-800 rounded animate-pulse" />
              <div className="h-12 bg-zinc-800 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}