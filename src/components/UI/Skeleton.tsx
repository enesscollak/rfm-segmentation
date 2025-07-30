import { SkeletonProps } from "@/types";

const Skeleton = ({ x, y }: SkeletonProps) => {
  return (
    <div className="mx-auto w-full">
      <div className="flex animate-pulse">
        <div className="flex-1">
          {Array.from({ length: x }).map((_, i) => (
            <div key={i} className="grid grid-cols-5 gap-2 mb-2">
              {Array.from({ length: y }).map((_, j) => (
                <div key={j} className="col-span-1 h-28 rounded bg-gray-200"></div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skeleton;