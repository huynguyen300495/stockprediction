import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface StockDataPoint {
  date: string;
  price: number;
  time?: string;
}

interface StockChartProps {
  data: StockDataPoint[];
  ticker: string;
}

export const StockChart = ({ data, ticker }: StockChartProps) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-400">
        No price data available
      </div>
    );
  }

  const minPrice = Math.min(...data.map(d => d.price));
  const maxPrice = Math.max(...data.map(d => d.price));
  const priceChange = data[data.length - 1].price - data[0].price;
  const percentChange = ((priceChange / data[0].price) * 100).toFixed(2);
  const isPositive = priceChange >= 0;

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-900 border border-white/20 rounded-lg p-3 shadow-xl">
          <p className="text-white font-semibold">${payload[0].value.toFixed(2)}</p>
          <p className="text-gray-400 text-xs">{data.time || data.date}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {/* Chart Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="text-3xl font-bold text-white">
            ${data[data.length - 1].price.toFixed(2)}
          </div>
          <div className={`flex items-center gap-2 mt-1 ${isPositive ? 'text-success' : 'text-danger'}`}>
            <svg className={`w-4 h-4 ${isPositive ? '' : 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v12" />
            </svg>
            <span className="font-semibold">
              ${Math.abs(priceChange).toFixed(2)} ({isPositive ? '+' : ''}{percentChange}%)
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400">Current Week</div>
          <div className="text-sm text-gray-300">{ticker}</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`colorPrice${isPositive ? 'Up' : 'Down'}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={isPositive ? '#10b981' : '#ef4444'} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={isPositive ? '#10b981' : '#ef4444'} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
            <XAxis
              dataKey="time"
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
              tickLine={false}
            />
            <YAxis
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
              tickLine={false}
              domain={[minPrice * 0.999, maxPrice * 1.001]}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isPositive ? '#10b981' : '#ef4444'}
              strokeWidth={2}
              fill={`url(#colorPrice${isPositive ? 'Up' : 'Down'})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
        <div>
          <div className="text-xs text-gray-400 mb-1">Open</div>
          <div className="text-sm font-medium text-white">${data[0].price.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">High</div>
          <div className="text-sm font-medium text-white">${maxPrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">Low</div>
          <div className="text-sm font-medium text-white">${minPrice.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};
