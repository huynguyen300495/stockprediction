# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## What You'll See

- **Hero Section**: "Weekly Predictions" with subtitle
- **Category Tabs**: Crypto (default), Stocks, Forex
- **Search Bar**: Search by ticker (e.g., BTC, AAPL)
- **Sort Dropdown**: Latest, Ending soon, Most votes
- **Prediction Cards**:
  - BTC, ETH (active) and SOL (locked) in Crypto
  - AAPL, TSLA in Stocks
  - EUR/USD, GBP/USD in Forex

## Testing Features

### Tab Switching
Click on different category tabs to filter predictions:
- Crypto tab → Shows BTC, ETH, SOL
- Stocks tab → Shows AAPL, TSLA
- Forex tab → Shows EUR/USD, GBP/USD

### Search
Type in the search bar:
- "BTC" → Shows only Bitcoin
- "AAPL" → Shows only Apple stock
- "EUR" → Shows EUR/USD pair

### Sorting
Change the sort dropdown:
- Latest → Newest predictions first
- Ending soon → Active predictions before locked ones
- Most votes → Highest vote count first

### Card States
- **Active cards** (green badge): Show full voting data, countdown timer
- **Locked cards** (gray badge): Show locked message and date

### Responsive Design
Resize your browser window:
- Desktop (>1024px): Two-column card layout
- Tablet/Mobile (<1024px): Stacked single-column layout

## Build for Production

```bash
npm run build
npm run preview
```

Enjoy exploring CrowdForecast!
