import { useParams, useNavigate } from 'react-router-dom';
import { mockPredictions } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { DivergingBar } from '../components/DivergingBar';
import { BucketDistribution } from '../components/BucketDistribution';
import { YesNoBar } from '../components/YesNoBar';
import { NewsList } from '../components/NewsList';
import { Comments } from '../components/Comments';

export const PredictionDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const prediction = mockPredictions.find(p => p.id === id);

  if (!prediction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Prediction Not Found</h2>
          <button
            onClick={() => navigate('/')}
            className="text-primary hover:text-primary-dark transition-colors"
          >
            ← Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const isLocked = prediction.status === 'locked';

  return (
    <div className="min-h-screen text-white">
      <div className="relative">
        {/* Header with back button */}
        <div className="border-b border-white/10 backdrop-blur-xl bg-black/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
              </button>
              <div className="text-xl font-bold text-white">CrowdForecast</div>
            </div>
          </div>
        </div>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {/* Hero Section */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="px-4 py-2 rounded-xl bg-primary/20 text-primary font-bold text-2xl border border-primary/30 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                  {prediction.ticker}
                </span>
                <span className="text-gray-400">{prediction.category.toUpperCase()}</span>
              </div>
              <StatusBadge status={prediction.status} />
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Weekly Market Prediction
            </h1>
            <div className="flex flex-wrap gap-4 text-gray-400">
              <span>{prediction.weekLabel}</span>
              {!isLocked && prediction.endsIn && (
                <span>
                  Ends in <span className="font-medium text-gray-300">{prediction.endsIn}</span>
                </span>
              )}
              {isLocked && (
                <span className="text-gray-500">
                  Locked on {prediction.lockedDate}
                </span>
              )}
            </div>
          </div>

          {isLocked ? (
            /* Locked State */
            <div className="rounded-2xl border border-gray-700/30 bg-gray-900/30 backdrop-blur-xl p-12 text-center">
              <svg className="mx-auto h-16 w-16 text-gray-500 mb-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <h3 className="text-xl font-medium text-gray-300 mb-2">Voting Closed</h3>
              <p className="text-gray-500 mb-6">
                This prediction locked on {prediction.lockedDate} market close.
              </p>
              <div className="max-w-2xl mx-auto">
                <DivergingBar
                  downPercent={prediction.downPercent}
                  upPercent={prediction.upPercent}
                  showLabels
                />
              </div>
            </div>
          ) : (
            /* Active State - Main Content */
            <div className="space-y-8">
              {/* Overview Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <div className="text-sm text-gray-400 mb-2">Total Votes</div>
                  <div className="text-3xl font-bold text-white">{prediction.totalVotes}</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <div className="text-sm text-gray-400 mb-2">Sentiment</div>
                  <div className="text-3xl font-bold text-success">{prediction.upPercent}% UP</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                  <div className="text-sm text-gray-400 mb-2">Time Remaining</div>
                  <div className="text-3xl font-bold text-white">{prediction.endsIn}</div>
                </div>
              </div>

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Market Direction */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Market Direction</h2>
                    <DivergingBar
                      downPercent={prediction.downPercent}
                      upPercent={prediction.upPercent}
                      showLabels
                    />
                  </div>

                  {/* Vote Distribution */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Vote Distribution</h2>
                    <BucketDistribution
                      buckets={prediction.voteBuckets}
                      totalVotes={prediction.totalVotes}
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Cast Your Vote */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Cast Your Vote</h2>
                    <YesNoBar
                      yesPercent={prediction.yesPercent}
                      yesVotes={prediction.yesVotes}
                      noPercent={prediction.noPercent}
                      noVotes={prediction.noVotes}
                      ticker={prediction.ticker}
                    />
                  </div>

                  {/* Recent News */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Recent News</h2>
                    <NewsList news={prediction.recentNews} />
                  </div>

                  {/* Prediction Info */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Prediction Details</h2>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Category:</span>
                        <span className="text-white font-medium">{prediction.category.toUpperCase()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Period:</span>
                        <span className="text-white font-medium">{prediction.weekLabel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status:</span>
                        <StatusBadge status={prediction.status} />
                      </div>
                      <div className="pt-3 border-t border-white/10 text-xs text-gray-500">
                        Vote based on the change from Monday to Friday close.
                        Votes lock and results settle on Friday after 4:00pm ET.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Comments Section */}
          <div className="mt-12">
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Discussion</h2>
              <Comments comments={prediction.comments} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
