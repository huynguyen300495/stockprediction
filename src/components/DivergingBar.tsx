interface DivergingBarProps {
  downPercent: number;
  upPercent: number;
  showLabels?: boolean;
}

export const DivergingBar = ({ downPercent, upPercent, showLabels = false }: DivergingBarProps) => {
  return (
    <div className="space-y-2">
      {showLabels && (
        <div className="flex justify-between items-center">
          <span className="text-danger font-semibold text-lg">
            ↓ {downPercent}%
          </span>
          <span className="text-success font-semibold text-lg">
            ↑ {upPercent}%
          </span>
        </div>
      )}
      <div className="flex h-3 rounded-full overflow-hidden bg-gray-700/30">
        <div
          className="bg-danger transition-all duration-300"
          style={{ width: `${downPercent}%` }}
        />
        <div
          className="bg-success transition-all duration-300"
          style={{ width: `${upPercent}%` }}
        />
      </div>
    </div>
  );
};
