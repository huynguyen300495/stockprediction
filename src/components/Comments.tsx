import { useState } from 'react';
import { Comment } from '../types';

interface CommentsProps {
  comments: Comment[];
}

export const Comments = ({ comments }: CommentsProps) => {
  const [commentList] = useState<Comment[]>(comments);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [hiddenReplies, setHiddenReplies] = useState<Set<string>>(new Set());

  const handleReply = (commentId: string) => {
    if (!replyText.trim()) return;

    // TODO: Submit reply to backend
    console.log('Reply to comment:', commentId, replyText);
    alert('Reply posted!');
    setReplyText('');
    setReplyingTo(null);
  };

  const toggleReplies = (commentId: string) => {
    setHiddenReplies(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-6">
      {/* Comments List */}
      <div className="space-y-4">
        {commentList.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <svg
              className="mx-auto h-12 w-12 text-gray-600 mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <p className="text-base mb-2">No predictions yet</p>
            <p className="text-sm">Cast your vote above to share your reasoning!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {commentList.map((comment) => (
              <div
                key={comment.id}
                className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/[0.07] transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                      <span className="text-primary font-semibold text-sm">
                        {comment.author[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-200">{comment.author}</p>
                      <p className="text-xs text-gray-500">{comment.timeAgo}</p>
                    </div>
                  </div>

                  {/* Vote buttons */}
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-success">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                      </svg>
                    </button>
                    <span className="text-sm font-medium text-gray-400 min-w-[20px] text-center">
                      {comment.votes}
                    </span>
                    <button className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-gray-400 hover:text-danger">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed">{comment.text}</p>

                {/* Reply button and toggle */}
                <div className="mt-3 flex items-center justify-between gap-4">
                  {comment.replies && comment.replies.length > 0 && (
                    <button
                      onClick={() => toggleReplies(comment.id)}
                      className="text-xs font-medium text-gray-400 hover:text-primary transition-colors flex items-center gap-1.5"
                    >
                      <svg
                        className={`w-3.5 h-3.5 transition-transform ${hiddenReplies.has(comment.id) ? 'rotate-0' : 'rotate-90'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      {hiddenReplies.has(comment.id) ? 'Show' : 'Hide'} {comment.replies.length} {comment.replies.length === 1 ? 'reply' : 'replies'}
                    </button>
                  )}
                  <button
                    onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                    className="text-xs font-medium text-gray-400 hover:text-primary transition-colors flex items-center gap-1 ml-auto"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                    </svg>
                    Reply
                  </button>
                </div>

                {/* Existing Replies */}
                {comment.replies && comment.replies.length > 0 && !hiddenReplies.has(comment.id) && (
                  <div className="mt-4 space-y-3 pl-8">
                    {comment.replies.map((reply) => (
                      <div key={reply.id} className="p-3 rounded-lg bg-white/[0.03] border border-white/5 border-l-2 border-l-primary/30">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center">
                              <span className="text-primary font-semibold text-xs">
                                {reply.author[0].toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-200 text-sm">{reply.author}</p>
                              <p className="text-xs text-gray-500">{reply.timeAgo}</p>
                            </div>
                          </div>

                          {/* Vote buttons for replies */}
                          <div className="flex items-center gap-1.5">
                            <button className="p-1 rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-success">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                              </svg>
                            </button>
                            <span className="text-xs font-medium text-gray-400 min-w-[16px] text-center">
                              {reply.votes}
                            </span>
                            <button className="p-1 rounded hover:bg-white/10 transition-colors text-gray-400 hover:text-danger">
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                          </div>
                        </div>

                        <p className="text-gray-300 text-sm leading-relaxed">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Reply form */}
                {replyingTo === comment.id && (
                  <div className="mt-4 pl-8">
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder={`Reply to ${comment.author}...`}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                      rows={2}
                    />
                    <div className="mt-2 flex gap-2 justify-end">
                      <button
                        onClick={() => {
                          setReplyingTo(null);
                          setReplyText('');
                        }}
                        className="px-3 py-1.5 text-xs font-medium text-gray-400 hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleReply(comment.id)}
                        disabled={!replyText.trim()}
                        className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-xs font-medium rounded-lg transition-all"
                      >
                        Post Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
