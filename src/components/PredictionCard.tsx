import { Link } from 'react-router-dom';
import { Prediction } from '../types';
import { StatusBadge } from './StatusBadge';
import { DivergingBar } from './DivergingBar';
import { BucketDistribution } from './BucketDistribution';
import { YesNoBar } from './YesNoBar';
import { NewsList } from './NewsList';

interface PredictionCardProps {
  prediction: Prediction;
}

export const PredictionCard = ({ prediction }: PredictionCardProps) => {
  const isLocked = prediction.status === 'locked';

  return (
    <div
      className={`rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
        isLocked
          ? 'bg-gray-900/30 border-gray-700/30 opacity-75'
          : 'bg-white/5 border-white/10 hover:bg-white/[0.07] hover:border-white/20'
      }`}
    >
      {/* Card Header */}
      <div className="p-6 pb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/5">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary font-semibold text-sm border border-primary/30">
            {prediction.ticker}
          </span>
          <span className="text-xs text-gray-400">{prediction.weekLabel}</span>
        </div>
        <div className="flex items-center gap-3">
          {!isLocked && prediction.endsIn && (
            <span className="text-xs text-gray-400">
              Ends in <span className="font-medium text-gray-300">{prediction.endsIn}</span>
            </span>
          )}
          <StatusBadge status={prediction.status} />
        </div>
      </div>

      {/* Card Body */}
      {isLocked ? (
        <div className="p-6">
          <div className="space-y-2">
            <p className="text-gray-400 font-medium">Voting closed.</p>
            <p className="text-sm text-gray-500">
              This prediction locked on {prediction.lockedDate} market close.
            </p>
          </div>
          <div className="mt-6 text-right">
            <Link
              to={`/prediction/${prediction.id}`}
              className="text-sm text-primary/60 hover:text-primary/80 transition-colors inline-flex items-center gap-1"
            >
              View details
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Vote Results & Distribution */}
            <div className="space-y-6">
              <DivergingBar
                downPercent={prediction.downPercent}
                upPercent={prediction.upPercent}
                showLabels
              />
              <BucketDistribution
                buckets={prediction.voteBuckets}
                totalVotes={prediction.totalVotes}
              />
            </div>

            {/* Right Column - Yes/No & News */}
            <div className="space-y-6">
              <YesNoBar
                yesPercent={prediction.yesPercent}
                yesVotes={prediction.yesVotes}
                noPercent={prediction.noPercent}
                noVotes={prediction.noVotes}
                ticker={prediction.ticker}
              />
              <NewsList news={prediction.recentNews} />
            </div>
          </div>

          {/* Card Footer */}
          <div className="px-6 pb-6 text-right">
            <Link
              to={`/prediction/${prediction.id}`}
              className="text-sm text-primary hover:text-primary-dark transition-colors inline-flex items-center gap-1 font-medium"
            >
              View details
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};
