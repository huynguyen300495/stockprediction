import { useState } from 'react';
import { VoteModal } from './VoteModal';
import { LoginModal } from './LoginModal';
import { useAuth } from '../contexts/AuthContext';

interface YesNoBarProps {
  yesPercent: number;
  yesVotes: number;
  noPercent: number;
  noVotes: number;
  ticker?: string;
}

export const YesNoBar = ({ yesPercent, yesVotes, noPercent, noVotes, ticker = 'ASSET' }: YesNoBarProps) => {
  const { isAuthenticated } = useAuth();
  const [isVoteModalOpen, setIsVoteModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [modalVoteType, setModalVoteType] = useState<'up' | 'down'>('up');

  const handleVote = (vote: 'yes' | 'no') => {
    setModalVoteType(vote === 'yes' ? 'up' : 'down');

    // Check if user is authenticated
    if (isAuthenticated) {
      setIsVoteModalOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsVoteModalOpen(true);
  };

  return (
    <div className="space-y-3">
      {/* Vote Buttons */}
      <div className="grid grid-cols-1 gap-3">
        {/* UP Button */}
        <button
          onClick={() => handleVote('yes')}
          className="group relative bg-white/5 border border-success/20 rounded-xl p-4 transition-all duration-300 hover:bg-success/10 hover:border-success/40 hover:shadow-lg hover:shadow-success/20 focus:outline-none focus:ring-2 focus:ring-success/50"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-success/20 border border-success/30 flex items-center justify-center group-hover:bg-success/30 transition-colors">
                <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v12" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <div className="text-base font-bold text-white">Bullish</div>
                <div className="text-xs text-gray-400 truncate">{yesVotes} {yesVotes === 1 ? 'vote' : 'votes'}</div>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xl font-bold text-success">{yesPercent}%</div>
            </div>
          </div>
        </button>

        {/* DOWN Button */}
        <button
          onClick={() => handleVote('no')}
          className="group relative bg-white/5 border border-danger/20 rounded-xl p-4 transition-all duration-300 hover:bg-danger/10 hover:border-danger/40 hover:shadow-lg hover:shadow-danger/20 focus:outline-none focus:ring-2 focus:ring-danger/50"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 flex-shrink-0 rounded-lg bg-danger/20 border border-danger/30 flex items-center justify-center group-hover:bg-danger/30 transition-colors">
                <svg className="w-5 h-5 text-danger" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </div>
              <div className="text-left min-w-0">
                <div className="text-base font-bold text-white">Bearish</div>
                <div className="text-xs text-gray-400 truncate">{noVotes} {noVotes === 1 ? 'vote' : 'votes'}</div>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-xl font-bold text-danger">{noPercent}%</div>
            </div>
          </div>
        </button>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Vote Modal */}
      <VoteModal
        isOpen={isVoteModalOpen}
        onClose={() => setIsVoteModalOpen(false)}
        voteType={modalVoteType}
        ticker={ticker}
      />
    </div>
  );
};
