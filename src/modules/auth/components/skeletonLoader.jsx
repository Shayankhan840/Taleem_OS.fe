const SkeletonBlock = ({
  widthClass = 'w-full',
  heightClass = 'h-4',
  radiusClass = 'rounded-xl',
}) => (
  <div
    className={[
      'animate-pulse bg-slate-200',
      widthClass,
      heightClass,
      radiusClass,
    ].join(' ')}
  />
);

const SkeletonLoader = () => (
  <div className="grid w-full max-w-[420px] gap-[18px] rounded-[18px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
    <SkeletonBlock widthClass="w-[35%]" heightClass="h-[22px]" radiusClass="rounded-[8px]" />

    <div className="grid gap-2">
      <SkeletonBlock widthClass="w-[28%]" heightClass="h-[14px]" radiusClass="rounded-[6px]" />
      <SkeletonBlock widthClass="w-full" heightClass="h-[46px]" radiusClass="rounded-xl" />
    </div>

    <div className="flex justify-end">
      <SkeletonBlock widthClass="w-[24%]" heightClass="h-[14px]" radiusClass="rounded-[6px]" />
    </div>

    <SkeletonBlock widthClass="w-full" heightClass="h-[48px]" radiusClass="rounded-xl" />
  </div>
);

export default SkeletonLoader;

