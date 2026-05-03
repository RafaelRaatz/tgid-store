export function ProductSkeleton() {
  return (
    <div className="card overflow-hidden">
      <div className="aspect-square shimmer bg-surface-hover" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-20 shimmer bg-surface-hover rounded" />
        <div className="h-4 shimmer bg-surface-hover rounded" />
        <div className="h-4 w-3/4 shimmer bg-surface-hover rounded" />
        <div className="h-3 w-24 shimmer bg-surface-hover rounded" />
        <div className="flex justify-between items-center pt-1">
          <div>
            <div className="h-5 w-28 shimmer bg-surface-hover rounded" />
            <div className="h-3 w-20 shimmer bg-surface-hover rounded mt-1" />
          </div>
          <div className="w-9 h-9 rounded-xl shimmer bg-surface-hover" />
        </div>
      </div>
    </div>
  )
}

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </>
  )
}
