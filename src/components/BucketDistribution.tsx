import { VoteBucket } from '../types';

interface BucketDistributionProps {
  buckets: VoteBucket[];
  totalVotes: number;
}

export const BucketDistribution = ({ buckets, totalVotes }: BucketDistributionProps) => {
  const maxVotes = Math.max(...buckets.map(b => b.downVotes + b.upVotes), 1);

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-medium text-gray-300">Vote Distribution</h4>
        <span className="text-xs text-gray-400">{totalVotes} votes</span>
      </div>

      <div className="space-y-2">
        {buckets.map((bucket) => {
          const total = bucket.downVotes + bucket.upVotes;
          const downWidth = total > 0 ? (bucket.downVotes / maxVotes) * 100 : 0;
          const upWidth = total > 0 ? (bucket.upVotes / maxVotes) * 100 : 0;

          return (
            <div
              key={bucket.range}
              className="grid items-center gap-2"
              style={{
                gridTemplateColumns: '60px 1fr 36px 14px 36px 1fr',
              }}
            >
              {/* Bucket label - fixed width */}
              <div className="text-xs text-gray-400">
                {bucket.range}
              </div>

              {/* Left bar area (DOWN) */}
              <div className="flex justify-end h-2">
                <div
                  className="h-full bg-danger/70 rounded-l transition-all duration-300"
                  style={{ width: `${downWidth}%` }}
                />
              </div>

              {/* Left count (DOWN votes) - fixed width, right aligned, tabular nums */}
              <div
                className="text-xs text-danger text-right"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {bucket.downVotes}
              </div>

              {/* Center divider - fixed width, centered */}
              <div className="text-xs text-gray-500 text-center">
                |
              </div>

              {/* Right count (UP votes) - fixed width, left aligned, tabular nums */}
              <div
                className="text-xs text-success text-left"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {bucket.upVotes}
              </div>

              {/* Right bar area (UP) */}
              <div className="flex justify-start h-2">
                <div
                  className="h-full bg-success/70 rounded-r transition-all duration-300"
                  style={{ width: `${upWidth}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-2 border-t border-gray-700/50 text-xs text-gray-400 text-right">
        Total: {totalVotes} votes
      </div>
    </div>
  );
};
