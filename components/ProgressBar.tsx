export default function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="absolute top-0 left-0 w-full h-1 bg-gray-700 z-20">
      <div
        className="h-full bg-white transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
