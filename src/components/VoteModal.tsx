import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';

interface VoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  voteType: 'up' | 'down';
  ticker: string;
}

const percentRanges = ['1–2%', '3–5%', '5–10%', '>10%'];
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const VoteModal = ({ isOpen, onClose, voteType, ticker }: VoteModalProps) => {
  const [selectedPercent, setSelectedPercent] = useState<string>('');
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [reasoning, setReasoning] = useState<string>('');

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!selectedPercent || !selectedDay) {
      alert('Please select both a percentage range and a day');
      return;
    }

    if (!reasoning.trim()) {
      alert('Please provide your reasoning for this prediction');
      return;
    }

    // TODO: Submit vote to backend and post reasoning as comment
    console.log({
      ticker,
      direction: voteType,
      percentRange: selectedPercent,
      day: selectedDay,
      reasoning,
    });

    alert(`Vote submitted: ${voteType.toUpperCase()} ${selectedPercent} by ${selectedDay}\n\nYour reasoning has been posted to Community Discussion.`);
    onClose();
    setSelectedPercent('');
    setSelectedDay('');
    setReasoning('');
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
      onClick={handleBackdropClick}
    >
      <div
        className="bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-white/10 rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative max-h-[92vh] flex flex-col"
        style={{
          animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: '0 25px 60px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05)',
        }}
      >
        {/* Header with gradient accent */}
        <div className="relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background: voteType === 'up'
                ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(34, 197, 94, 0) 100%)'
                : 'linear-gradient(135deg, rgba(239, 68, 68, 0.2) 0%, rgba(239, 68, 68, 0) 100%)',
            }}
          />
          <div className="relative p-8 pb-6">
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-white/10 rounded-xl transition-all duration-200 group"
            >
              <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex items-center gap-4 mb-3">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold ${
                voteType === 'up'
                  ? 'bg-success/20 text-success border-2 border-success/30'
                  : 'bg-danger/20 text-danger border-2 border-danger/30'
              }`}>
                {voteType === 'up' ? '↑' : '↓'}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">
                  {voteType === 'up' ? 'Bullish' : 'Bearish'} Prediction
                </h2>
                <p className="text-sm text-gray-400">
                  {ticker} • Weekly forecast
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 pb-6 space-y-7 overflow-y-auto">
          {/* Percent Range Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              Expected Movement
            </label>
            <div className="grid grid-cols-2 gap-3">
              {percentRanges.map((range) => (
                <button
                  key={range}
                  onClick={() => setSelectedPercent(range)}
                  className={`relative p-4 rounded-xl border-2 transition-all duration-200 font-semibold text-base overflow-hidden group ${
                    selectedPercent === range
                      ? voteType === 'up'
                        ? 'border-success bg-success/15 text-success shadow-lg shadow-success/20'
                        : 'border-danger bg-danger/15 text-danger shadow-lg shadow-danger/20'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10 hover:scale-105'
                  }`}
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                    voteType === 'up' ? 'bg-success/5' : 'bg-danger/5'
                  }`} />
                  <span className="relative">{range}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Day Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Target Day
            </label>
            <div className="grid grid-cols-3 gap-2">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`relative p-3.5 rounded-xl border-2 transition-all duration-200 font-medium text-sm overflow-hidden group ${
                    selectedDay === day
                      ? voteType === 'up'
                        ? 'border-success bg-success/15 text-success shadow-lg shadow-success/20'
                        : 'border-danger bg-danger/15 text-danger shadow-lg shadow-danger/20'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10 hover:scale-105'
                  }`}
                >
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                    voteType === 'up' ? 'bg-success/5' : 'bg-danger/5'
                  }`} />
                  <span className="relative">{day.slice(0, 3)}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reasoning */}
          <div>
            <label className="block text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Your Reasoning
              <span className="text-xs text-danger font-normal">(Required)</span>
            </label>
            <div className="relative">
              <textarea
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value)}
                placeholder={`Share your reasoning for this ${voteType === 'up' ? 'bullish' : 'bearish'} prediction...`}
                className={`w-full px-4 py-3.5 bg-white/5 border-2 rounded-xl text-white placeholder-gray-500 focus:outline-none resize-none transition-all duration-200 ${
                  reasoning.length > 0
                    ? voteType === 'up'
                      ? 'border-success/30 focus:border-success/50 focus:bg-success/5'
                      : 'border-danger/30 focus:border-danger/50 focus:bg-danger/5'
                    : 'border-white/10 focus:border-white/30 focus:bg-white/10'
                }`}
                rows={4}
                maxLength={500}
              />
              <div className="mt-2 flex items-center justify-between">
                <div className="text-xs text-gray-500">
                  {reasoning.length > 0 && (
                    <span className="flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Analysis added
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {reasoning.length}/500
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          {selectedPercent && selectedDay && (
            <div className={`relative p-5 rounded-2xl border-2 overflow-hidden ${
              voteType === 'up'
                ? 'bg-success/10 border-success/30'
                : 'bg-danger/10 border-danger/30'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                <svg className={voteType === 'up' ? 'text-success' : 'text-danger'} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                </svg>
              </div>
              <div className="relative">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Summary</p>
                </div>
                <p className="text-lg font-bold text-white leading-relaxed">
                  {ticker} will move{' '}
                  <span className={`${voteType === 'up' ? 'text-success' : 'text-danger'} font-extrabold`}>
                    {voteType === 'up' ? 'UP ↑' : 'DOWN ↓'} {selectedPercent}
                  </span>{' '}
                  by {selectedDay}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-8 pt-6 bg-gradient-to-t from-black/20 to-transparent border-t border-white/5 flex gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3.5 rounded-xl font-semibold text-gray-300 bg-white/5 border-2 border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-200 hover:scale-105"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedPercent || !selectedDay || !reasoning.trim()}
            className={`relative flex-1 px-6 py-3.5 rounded-xl font-bold text-white transition-all duration-200 overflow-hidden group ${
              selectedPercent && selectedDay && reasoning.trim()
                ? voteType === 'up'
                  ? 'bg-gradient-to-r from-success to-green-500 hover:shadow-2xl hover:shadow-success/40 hover:scale-105'
                  : 'bg-gradient-to-r from-danger to-red-500 hover:shadow-2xl hover:shadow-danger/40 hover:scale-105'
                : 'bg-gray-700 cursor-not-allowed opacity-50'
            }`}
          >
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity ${
              voteType === 'up' ? 'bg-white' : 'bg-white'
            }`} />
            <span className="relative flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Submit Prediction
            </span>
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};
