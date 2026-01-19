import { Prediction, StockDataPoint } from '../types';

// Helper to generate realistic intraday price data
const generatePriceData = (basePrice: number, volatility: number, trend: number): StockDataPoint[] => {
  const data: StockDataPoint[] = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const hours = ['9:30', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

  let currentPrice = basePrice;

  days.forEach((day) => {
    hours.forEach((hour) => {
      // Add trend and random volatility
      const change = (Math.random() - 0.5) * volatility + trend;
      currentPrice += change;

      data.push({
        date: day,
        time: `${day} ${hour}`,
        price: currentPrice
      });
    });
  });

  return data;
};

export const mockPredictions: Prediction[] = [
  {
    id: '1',
    ticker: 'BTC',
    category: 'crypto',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 22h',
    status: 'active',
    downPercent: 34,
    upPercent: 66,
    totalVotes: 9,
    voteBuckets: [
      { range: '1–2%', downVotes: 2, upVotes: 1 },
      { range: '3–5%', downVotes: 1, upVotes: 2 },
      { range: '5–10%', downVotes: 0, upVotes: 2 },
      { range: '>10%', downVotes: 0, upVotes: 1 },
    ],
    yesPercent: 56,
    yesVotes: 5,
    noPercent: 44,
    noVotes: 4,
    recentNews: [
      { title: 'Bitcoin ETF sees record inflows', source: 'CoinDesk', timeAgo: '2h' },
      { title: 'Major exchange announces new features', source: 'Decrypt', timeAgo: '5h' },
      { title: 'Regulatory clarity improves sentiment', source: 'TheBlock', timeAgo: '8h' },
    ],
    comments: [
      {
        id: '1',
        author: 'CryptoTrader',
        text: 'Looking bullish! The ETF inflows are a strong indicator. I predict 5-10% up by Wednesday.',
        timeAgo: '1h',
        votes: 12,
        replies: [
          { id: '1-1', author: 'BTCBull', text: 'Agreed! The momentum is clearly building.', timeAgo: '45m', votes: 3 },
          { id: '1-2', author: 'SkepticalTrader', text: 'But what about the regulatory concerns? Could dampen the rally.', timeAgo: '30m', votes: 1 },
        ]
      },
      {
        id: '2',
        author: 'MarketWatcher',
        text: 'I think we might see some consolidation before the next leg up. Expecting 1-2% movement by Friday.',
        timeAgo: '3h',
        votes: 5,
        replies: [
          { id: '2-1', author: 'TechnicalAnalyst', text: 'The RSI supports your thesis. Good call.', timeAgo: '2h', votes: 4 },
        ]
      },
      {
        id: '3',
        author: 'BTCMaxi',
        text: 'Historical data suggests we are in accumulation phase. Long term bullish. Predicting >10% by Friday.',
        timeAgo: '5h',
        votes: 8,
        replies: [
          { id: '3-1', author: 'DataDriven', text: 'Can you share which historical patterns you are referencing?', timeAgo: '4h', votes: 2 },
          { id: '3-2', author: 'BTCMaxi', text: 'Looking at 2020 Q4 and 2023 Q1 patterns. Very similar setups.', timeAgo: '3h', votes: 5 },
          { id: '3-3', author: 'ChartGuru', text: 'I see the similarity but volume profile is different this time.', timeAgo: '2h', votes: 1 },
        ]
      },
    ],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(64500, 800, 50),
  },
  {
    id: '2',
    ticker: 'ETH',
    category: 'crypto',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 22h',
    status: 'active',
    downPercent: 45,
    upPercent: 55,
    totalVotes: 12,
    voteBuckets: [
      { range: '1–2%', downVotes: 3, upVotes: 2 },
      { range: '3–5%', downVotes: 1, upVotes: 3 },
      { range: '5–10%', downVotes: 1, upVotes: 1 },
      { range: '>10%', downVotes: 0, upVotes: 1 },
    ],
    yesPercent: 58,
    yesVotes: 7,
    noPercent: 42,
    noVotes: 5,
    recentNews: [
      { title: 'Ethereum update – Layer 2 scaling', source: 'Decrypt', timeAgo: '4h' },
      { title: 'DeFi funding reaches new high', source: 'TheBlock', timeAgo: '6h' },
    ],
    comments: [
      { id: '4', author: 'ETHInvestor', text: 'Layer 2 scaling is the key to mass adoption. Very optimistic about this.', timeAgo: '2h', votes: 7 },
    ],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(3200, 45, 15),
  },
  {
    id: '3',
    ticker: 'SOL',
    category: 'crypto',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '',
    status: 'locked',
    downPercent: 52,
    upPercent: 48,
    totalVotes: 15,
    voteBuckets: [
      { range: '1–2%', downVotes: 4, upVotes: 3 },
      { range: '3–5%', downVotes: 2, upVotes: 2 },
      { range: '5–10%', downVotes: 2, upVotes: 1 },
      { range: '>10%', downVotes: 0, upVotes: 1 },
    ],
    yesPercent: 53,
    yesVotes: 8,
    noPercent: 47,
    noVotes: 7,
    recentNews: [
      { title: 'Solana network upgrade completed', source: 'CoinDesk', timeAgo: '1d' },
    ],
    comments: [],
    lockedDate: 'Apr 22, 2024 at 4:00pm',
    createdAt: new Date('2024-04-16'),
    priceData: generatePriceData(145, 5, -0.5),
  },
  {
    id: '4',
    ticker: 'AAPL',
    category: 'stocks',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 21h',
    status: 'active',
    downPercent: 40,
    upPercent: 60,
    totalVotes: 18,
    voteBuckets: [
      { range: '1–2%', downVotes: 4, upVotes: 5 },
      { range: '3–5%', downVotes: 2, upVotes: 4 },
      { range: '5–10%', downVotes: 1, upVotes: 2 },
      { range: '>10%', downVotes: 0, upVotes: 0 },
    ],
    yesPercent: 61,
    yesVotes: 11,
    noPercent: 39,
    noVotes: 7,
    recentNews: [
      { title: 'Apple announces Q2 earnings beat', source: 'Bloomberg', timeAgo: '3h' },
      { title: 'New product line unveiled', source: 'CNBC', timeAgo: '7h' },
    ],
    comments: [],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(175, 2.5, 0.3),
  },
  {
    id: '5',
    ticker: 'TSLA',
    category: 'stocks',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 21h',
    status: 'active',
    downPercent: 55,
    upPercent: 45,
    totalVotes: 22,
    voteBuckets: [
      { range: '1–2%', downVotes: 6, upVotes: 4 },
      { range: '3–5%', downVotes: 4, upVotes: 3 },
      { range: '5–10%', downVotes: 2, upVotes: 2 },
      { range: '>10%', downVotes: 1, upVotes: 0 },
    ],
    yesPercent: 50,
    yesVotes: 11,
    noPercent: 50,
    noVotes: 11,
    recentNews: [
      { title: 'Tesla production numbers released', source: 'Reuters', timeAgo: '1h' },
      { title: 'EV market analysis shows growth', source: 'WSJ', timeAgo: '4h' },
    ],
    comments: [],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(185, 4, -0.2),
  },
  {
    id: '6',
    ticker: 'EUR/USD',
    category: 'forex',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 20h',
    status: 'active',
    downPercent: 48,
    upPercent: 52,
    totalVotes: 14,
    voteBuckets: [
      { range: '1–2%', downVotes: 4, upVotes: 5 },
      { range: '3–5%', downVotes: 2, upVotes: 2 },
      { range: '5–10%', downVotes: 1, upVotes: 0 },
      { range: '>10%', downVotes: 0, upVotes: 0 },
    ],
    yesPercent: 57,
    yesVotes: 8,
    noPercent: 43,
    noVotes: 6,
    recentNews: [
      { title: 'ECB policy meeting minutes', source: 'Forex Factory', timeAgo: '5h' },
      { title: 'USD strength continues', source: 'FXStreet', timeAgo: '9h' },
    ],
    comments: [],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(1.0825, 0.008, 0.0002),
  },
  {
    id: '7',
    ticker: 'GBP/USD',
    category: 'forex',
    weekLabel: 'Week of Mon-Fri',
    endsIn: '3d 20h',
    status: 'active',
    downPercent: 62,
    upPercent: 38,
    totalVotes: 10,
    voteBuckets: [
      { range: '1–2%', downVotes: 4, upVotes: 2 },
      { range: '3–5%', downVotes: 2, upVotes: 1 },
      { range: '5–10%', downVotes: 1, upVotes: 1 },
      { range: '>10%', downVotes: 0, upVotes: 0 },
    ],
    yesPercent: 60,
    yesVotes: 6,
    noPercent: 40,
    noVotes: 4,
    recentNews: [
      { title: 'Bank of England rate decision', source: 'Reuters', timeAgo: '6h' },
    ],
    comments: [],
    createdAt: new Date('2024-04-23'),
    priceData: generatePriceData(1.2650, 0.007, -0.0001),
  },
];
