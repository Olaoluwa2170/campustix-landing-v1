import { cn } from "@/lib/utils";

export function LoadingScreen() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="flex flex-col items-center space-y-5">
        {/* Loading Animation */}
        <div className="flex space-x-2 animate-bounce">
          <div className="w-6 h-6 bg-white rounded-full"></div>
          <div className="w-6 h-6 bg-white rounded-full"></div>
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </div>

        {/* Loading Text */}
        <h1 className="text-white text-4xl font-jolly-lodger">
          Campus Tix
        </h1>
      </div>
    </div>
  );
}
export function InLoader({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-center min-h-[40vh] bg-gradient-to-r from-indigo-600 to-purple-600",
        className
      )}
    >
      <div className="flex flex-col items-center space-y-5">
        {/* Loading Animation */}
        <div className="flex space-x-2 animate-bounce">
          <div className="w-6 h-6 bg-white rounded-full"></div>
          <div className="w-6 h-6 bg-white rounded-full"></div>
          <div className="w-6 h-6 bg-white rounded-full"></div>
        </div>

        {/* Loading Text */}
        <h1 className="text-white text-4xl font-jolly_lodger">Campus Tix</h1>
      </div>
    </div>
  );
}
