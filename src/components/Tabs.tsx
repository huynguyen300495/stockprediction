import { Category } from '../types';

interface TabsProps {
  activeCategory: Category;
  onChange: (category: Category) => void;
}

interface TabItem {
  id: Category;
  label: string;
  icon: string;
}

const tabs: TabItem[] = [
  { id: 'crypto', label: 'Crypto', icon: '₿' },
  { id: 'stocks', label: 'Stocks', icon: '📈' },
  { id: 'forex', label: 'Forex', icon: '💱' },
];

export const Tabs = ({ activeCategory, onChange }: TabsProps) => {
  return (
    <div className="flex gap-1 p-1 bg-white/5 rounded-lg border border-white/10">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`flex-1 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-900 ${
            activeCategory === tab.id
              ? 'bg-primary text-white shadow-lg shadow-primary/30'
              : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
          }`}
          aria-label={`Filter by ${tab.label}`}
          aria-pressed={activeCategory === tab.id}
        >
          <span className="mr-2">{tab.icon}</span>
          {tab.label}
        </button>
      ))}
    </div>
  );
};
