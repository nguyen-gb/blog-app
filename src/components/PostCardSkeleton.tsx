export default function PostCardSkeleton() {
  return (
    <div className="bg-foreground/10 p-4 rounded-lg shadow-sm animate-pulse">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-foreground/20" />
        <div className="flex flex-col gap-2">
          <div className="w-24 h-4 bg-foreground/20 rounded" />
          <div className="w-16 h-3 bg-foreground/20 rounded" />
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <div className="w-full h-4 bg-foreground/20 rounded" />
        <div className="w-5/6 h-4 bg-foreground/20 rounded" />
        <div className="w-4/6 h-4 bg-foreground/20 rounded" />
      </div>

      <div className="flex justify-between items-center mt-3 text-sm">
        <div className="w-16 h-3 bg-foreground/20 rounded" />
        <div className="w-20 h-3 bg-foreground/20 rounded" />
      </div>

      <div className="border-t border-gray-200 mt-3 pt-2 flex justify-around text-sm">
        <div className="w-24 h-8 bg-foreground/20 rounded-xl" />
        <div className="w-24 h-8 bg-foreground/20 rounded-xl" />
      </div>
    </div>
  );
}
