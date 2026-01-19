# CrowdForecast - Weekly Predictions

A responsive dark-mode web application for weekly market predictions, built with React, TypeScript, and Tailwind CSS.

## Features

- **Modern UI**: Glassmorphism design with deep purple/indigo gradient background
- **Category Tabs**: Filter predictions by Crypto, Stocks, or Forex
- **Real-time Search**: Search predictions by ticker symbol
- **Flexible Sorting**: Sort by Latest, Ending soon, or Most votes
- **Responsive Design**: Mobile-first approach with stacked layouts on smaller screens
- **Accessibility**: ARIA labels, keyboard navigation, and proper focus states
- **Interactive Cards**: Detailed prediction cards with vote distribution, yes/no bars, and recent news

## Project Structure

```
crowdforecast/
├── src/
│   ├── components/
│   │   ├── Header.tsx              # App header with logo and login
│   │   ├── Tabs.tsx                # Category filter tabs
│   │   ├── SearchBar.tsx           # Ticker search input
│   │   ├── SortSelect.tsx          # Sort dropdown
│   │   ├── PredictionCard.tsx      # Main prediction card component
│   │   ├── StatusBadge.tsx         # Active/Locked status badge
│   │   ├── DivergingBar.tsx        # Down/Up percentage bar
│   │   ├── BucketDistribution.tsx  # Vote distribution by buckets
│   │   ├── YesNoBar.tsx            # Yes/No vote visualization
│   │   └── NewsList.tsx            # Recent news items
│   ├── data/
│   │   └── mockData.ts             # Mock prediction data
│   ├── types/
│   │   └── index.ts                # TypeScript type definitions
│   ├── App.tsx                     # Main application component
│   ├── main.tsx                    # Application entry point
│   └── index.css                   # Global styles and Tailwind config
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS processing

## Key Components

### PredictionCard
The main card component displaying:
- Ticker and week label
- Status badge (Active/Locked)
- Countdown timer
- Vote direction distribution (Down/Up)
- Bucket-based vote breakdown
- Yes/No vote bar
- Recent news items
- View details link

### Filtering & Sorting
- **Category Tabs**: Filter by Crypto, Stocks, or Forex
- **Search**: Real-time ticker symbol search
- **Sort Options**:
  - Latest: Newest predictions first
  - Ending soon: Active predictions first
  - Most votes: Highest vote count first

### Responsive Design
- Desktop: Two-column card layout
- Tablet: Stacked columns within cards
- Mobile: Full-width single column

## Accessibility Features

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus visible states
- Proper color contrast ratios
- Screen reader friendly

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```js
colors: {
  primary: { /* Blue accent */ },
  success: { /* Green for up/yes */ },
  danger: { /* Red for down/no */ },
}
```

### Mock Data
Modify `src/data/mockData.ts` to add or change prediction data.

## License

MIT
# stockprediction
