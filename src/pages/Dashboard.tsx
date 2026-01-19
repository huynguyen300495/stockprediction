import { useState, useMemo } from 'react';
import { Category, SortOption } from '../types';
import { mockPredictions } from '../data/mockData';
import { Tabs } from '../components/Tabs';
import { SearchBar } from '../components/SearchBar';
import { SortSelect } from '../components/SortSelect';
import { PredictionCard } from '../components/PredictionCard';

export const Dashboard = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('crypto');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('latest');
  const [isLoading] = useState(false);

  // Filter and sort predictions
  const filteredPredictions = useMemo(() => {
    let filtered = mockPredictions.filter((prediction) => {
      // Filter by category
      if (prediction.category !== activeCategory) return false;

      // Filter by search query
      if (searchQuery && !prediction.ticker.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      return true;
    });

    // Sort predictions
    filtered = [...filtered].sort((a, b) => {
      switch (sortOption) {
        case 'latest':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'ending-soon':
          // Active predictions first, then by ticker
          if (a.status === 'active' && b.status === 'locked') return -1;
          if (a.status === 'locked' && b.status === 'active') return 1;
          return 0;
        case 'most-votes':
          return b.totalVotes - a.totalVotes;
        default:
          return 0;
      }
    });

    return filtered;
  }, [activeCategory, searchQuery, sortOption]);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Hero Section */}
      <div className="mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Weekly Predictions
        </h1>
        <p className="text-gray-400 text-base sm:text-lg">
          Vote on weekly market movements ending this Friday, April 26th.
        </p>
      </div>

      {/* Navigation / Filter Row */}
      <div className="mb-8 space-y-4">
        {/* Centered Tabs */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            <Tabs activeCategory={activeCategory} onChange={setActiveCategory} />
          </div>
        </div>
        {/* Search and Sort */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <SortSelect value={sortOption} onChange={setSortOption} />
          </div>
        </div>
      </div>

      {/* Prediction Cards */}
      <div className="space-y-6">
        {isLoading ? (
          // Loading skeleton
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 h-96 animate-pulse"
              >
                <div className="h-6 bg-white/10 rounded w-1/4 mb-4" />
                <div className="h-4 bg-white/10 rounded w-3/4 mb-2" />
                <div className="h-4 bg-white/10 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filteredPredictions.length === 0 ? (
          // Empty state
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-500 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-gray-300 mb-2">No predictions found</h3>
            <p className="text-gray-500">
              {searchQuery
                ? `No predictions match "${searchQuery}"`
                : 'No predictions available for this category'}
            </p>
          </div>
        ) : (
          // Prediction cards
          filteredPredictions.map((prediction) => (
            <PredictionCard key={prediction.id} prediction={prediction} />
          ))
        )}
      </div>

      {/* Footnote */}
      <div className="mt-12 pt-8 border-t border-white/10">
        <p className="text-xs text-gray-500 text-center">
          Vote based on the change from Monday to Friday close. Votes lock and results settle
          on Friday after 4:00pm ET.
        </p>
      </div>
    </main>
  );
};
