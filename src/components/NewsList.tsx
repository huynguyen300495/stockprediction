import { NewsItem } from '../types';

interface NewsListProps {
  news: NewsItem[];
}

export const NewsList = ({ news }: NewsListProps) => {
  if (news.length === 0) {
    return (
      <div className="text-sm text-gray-500 italic">
        No recent news available
      </div>
    );
  }

  return (
    <div className="space-y-3.5 w-full">
      {news.map((item, index) => (
        <a
          key={index}
          href="#"
          className="flex gap-3 items-center justify-between w-full group hover:bg-white/5 -mx-2 px-2 py-2.5 rounded-lg transition-colors"
          onClick={(e) => e.preventDefault()}
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex-shrink-0">
              <svg className="w-5 h-5 text-primary group-hover:text-primary-light transition-colors" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clipRule="evenodd" />
                <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z" />
              </svg>
            </div>
            <p className="text-base font-medium text-gray-200 group-hover:text-white leading-relaxed truncate transition-colors">
              {item.title}
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <span className="text-sm font-semibold text-gray-400 group-hover:text-gray-300 transition-colors whitespace-nowrap">{item.source}</span>
            <span className="text-gray-500 mx-1.5">·</span>
            <span className="text-sm text-gray-500 group-hover:text-gray-400 transition-colors whitespace-nowrap">{item.timeAgo}</span>
          </div>
        </a>
      ))}
    </div>
  );
};
