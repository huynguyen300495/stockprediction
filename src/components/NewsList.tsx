import { NewsItem } from '../types';

interface NewsListProps {
  news: NewsItem[];
}

export const NewsList = ({ news }: NewsListProps) => {
  if (news.length === 0) {
    return (
      <div className="text-xs text-gray-500 italic">
        No recent news available
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-medium text-gray-300">Recent News</h4>
      <div className="space-y-2">
        {news.map((item, index) => (
          <div key={index} className="flex gap-2">
            <div className="mt-1">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
                <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z" />
              </svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-300 line-clamp-2">{item.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {item.source} · {item.timeAgo}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
