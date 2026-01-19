import { useParams, useNavigate } from 'react-router-dom';
import { mockPredictions } from '../data/mockData';
import { StatusBadge } from '../components/StatusBadge';
import { DivergingBar } from '../components/DivergingBar';
import { BucketDistribution } from '../components/BucketDistribution';
import { YesNoBar } from '../components/YesNoBar';
import { NewsList } from '../components/NewsList';
import { Comments } from '../components/Comments';
import { StockChart } from '../components/StockChart';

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

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Compact Header Section */}
          <div className="mb-6">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-3">
              <div className="flex items-center gap-4">
                <span className="px-5 py-2.5 rounded-xl bg-primary/20 text-primary font-bold text-3xl border border-primary/30 shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                  {prediction.ticker}
                </span>
                <div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider">{prediction.category}</div>
                  <div className="text-gray-400 text-sm">{prediction.weekLabel}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={prediction.status} />
                {!isLocked && prediction.endsIn && (
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Ends in</div>
                    <div className="text-sm font-semibold text-white">{prediction.endsIn}</div>
                  </div>
                )}
              </div>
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
            <div className="space-y-6">
              {/* Price Chart - Full Width */}
              {prediction.priceData && prediction.priceData.length > 0 && (
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 shadow-xl">
                  <StockChart data={prediction.priceData} ticker={prediction.ticker} />
                </div>
              )}

              {/* Main 2-Column Layout */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:items-start">
                {/* Left Column - Analytics */}
                <div className="xl:col-span-8 flex flex-col gap-6">
                  {/* Market Sentiment & Distribution - Grouped */}
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-xl font-bold text-white">Market Sentiment & Movement</h2>
                      <div className="text-xs px-3 py-1 rounded-full bg-white/10 text-gray-400">
                        {prediction.totalVotes} votes
                      </div>
                    </div>

                    {/* Sentiment Bar */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wider">Overall Direction</h3>
                      <DivergingBar
                        downPercent={prediction.downPercent}
                        upPercent={prediction.upPercent}
                        showLabels
                      />
                    </div>

                    {/* Distribution */}
                    <div className="pt-6 border-t border-white/10">
                      <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">Expected Price Movement</h3>
                      <BucketDistribution
                        buckets={prediction.voteBuckets}
                        totalVotes={prediction.totalVotes}
                      />
                    </div>
                  </div>

                  {/* Recent News - Full Width on Mobile */}
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-6 shadow-xl">
                    <div className="flex items-center gap-2 mb-5">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                      <h2 className="text-xl font-bold text-white">Recent News</h2>
                    </div>
                    <NewsList news={prediction.recentNews} />
                  </div>
                </div>

                {/* Right Sidebar - Actions & Info */}
                <div className="xl:col-span-4 xl:self-stretch">
                  {/* Cast Your Vote + Key Metrics - Combined - Full Height */}
                  <div className="rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-primary/10 via-white/5 to-white/[0.02] backdrop-blur-xl shadow-2xl xl:h-full flex flex-col overflow-hidden xl:sticky xl:top-6">
                    <div className="p-6 flex-shrink-0">
                      <div className="flex items-center gap-2 mb-6">
                        <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <h2 className="text-lg font-bold text-white">Cast Your Vote</h2>
                      </div>

                      <YesNoBar
                        yesPercent={prediction.yesPercent}
                        yesVotes={prediction.yesVotes}
                        noPercent={prediction.noPercent}
                        noVotes={prediction.noVotes}
                        ticker={prediction.ticker}
                      />
                    </div>

                    {/* Key Metrics inside voting card */}
                    <div className="px-6 pb-6 flex-grow overflow-y-auto">
                      <div className="pt-6 border-t border-white/10 space-y-6">
                        <div>
                          <h3 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Key Metrics</h3>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Community Votes</span>
                              <span className="text-base font-bold text-white flex-shrink-0">{prediction.totalVotes}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Bullish</span>
                              <span className="text-base font-bold text-success flex-shrink-0">{prediction.upPercent}%</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Bearish</span>
                              <span className="text-base font-bold text-danger flex-shrink-0">{prediction.downPercent}%</span>
                            </div>
                          </div>
                        </div>

                        {/* Prediction Period */}
                        <div className="pt-6 border-t border-white/10">
                          <h3 className="text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider">Prediction Period</h3>
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Time Frame</span>
                              <span className="text-sm font-semibold text-white flex-shrink-0">{prediction.weekLabel}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Ends In</span>
                              <span className="text-sm font-semibold text-primary flex-shrink-0">{prediction.endsIn}</span>
                            </div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-300 flex-shrink-0">Status</span>
                              <span className="flex-shrink-0"><StatusBadge status={prediction.status} /></span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 flex-shrink-0 border-t border-white/10 pt-6">
                      <div className="text-xs text-gray-400">
                        Vote based on Mon-Fri price change. Locks Friday 4PM ET.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Comments Section */}
          <div className="mt-8">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl p-8 shadow-xl">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Community Discussion</h2>
                    <p className="text-sm text-gray-400 mt-0.5">Share your insights and analysis</p>
                  </div>
                </div>
                {prediction.comments.length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                    <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-semibold text-white">
                      {prediction.comments.length}
                    </span>
                    <span className="text-sm text-gray-400">
                      {prediction.comments.length === 1 ? 'comment' : 'comments'}
                    </span>
                  </div>
                )}
              </div>
              <Comments comments={prediction.comments} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
