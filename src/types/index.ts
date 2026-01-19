export type Category = 'crypto' | 'stocks' | 'forex';

export type Status = 'active' | 'locked';

export type SortOption = 'latest' | 'ending-soon' | 'most-votes';

export interface VoteBucket {
  range: string;
  downVotes: number;
  upVotes: number;
}

export interface NewsItem {
  title: string;
  source: string;
  timeAgo: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
  timeAgo: string;
  votes: number;
  replies?: Comment[];
}

export interface StockDataPoint {
  date: string;
  price: number;
  time?: string;
}

export interface Prediction {
  id: string;
  ticker: string;
  category: Category;
  weekLabel: string;
  endsIn: string;
  status: Status;
  downPercent: number;
  upPercent: number;
  totalVotes: number;
  voteBuckets: VoteBucket[];
  yesPercent: number;
  yesVotes: number;
  noPercent: number;
  noVotes: number;
  recentNews: NewsItem[];
  comments: Comment[];
  lockedDate?: string;
  createdAt: Date;
  priceData?: StockDataPoint[];
}
