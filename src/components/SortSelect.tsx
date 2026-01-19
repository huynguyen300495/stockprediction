import { SortOption } from '../types';

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'latest', label: 'Latest' },
  { value: 'ending-soon', label: 'Ending soon' },
  { value: 'most-votes', label: 'Most votes' },
];

export const SortSelect = ({ value, onChange }: SortSelectProps) => {
  return (
    <div className="relative">
      <label htmlFor="sort-select" className="sr-only">
        Sort predictions
      </label>
      <select
        id="sort-select"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="appearance-none pl-4 pr-10 py-2.5 border border-white/10 rounded-lg bg-white/5 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all backdrop-blur-sm cursor-pointer"
        aria-label="Sort predictions by"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value} className="bg-gray-900">
            Sort by: {option.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <svg
          className="h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
};
