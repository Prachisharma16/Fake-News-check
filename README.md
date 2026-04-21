# Fake News Detection App

A modern, full-featured React application that analyzes articles for credibility and potential misinformation using AI-powered analysis from Anthropic's Claude.

## Features

### Core Features
- **Dual Input Modes**: Paste article text or enter a URL
- **AI-Powered Analysis**: Uses Claude Sonnet 4 to analyze credibility
- **Real-time Results**: Instant analysis with animated loading indicators
- **History Tracking**: Stores up to 20 previous analyses in localStorage
- **Responsive Design**: Beautiful dark theme optimized for all screen sizes

### Analysis Results
- **Verdict Badge**: REAL (green), FAKE (red), or UNCERTAIN (amber)
- **Confidence Levels**: High, Medium, or Low
- **Sentiment Analysis**: Balanced, Sensationalist, Alarmist, Fear-mongering, or Promotional
- **Animated Score Bars**: Visual representation of real vs. fake probability (0-100%)
- **Red Flags**: Detected suspicious patterns and misleading indicators
- **Credibility Signals**: Positive indicators found in the article
- **Text Highlighting**: Suspicious words highlighted in red, credible phrases in green (text mode only)

## Setup Instructions

### 1. Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Anthropic API Key (get one at [console.anthropic.com](https://console.anthropic.com))

### 2. Installation

```bash
# Navigate to the project directory
cd "Fake News detection"

# Install dependencies
npm install
```

### 3. Configure API Key

Create a `.env.local` file in the project root and add your Anthropic API key:

```
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

⚠️ **Important**: Never commit `.env.local` to version control. Add it to `.gitignore` (already included).

### 4. Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Usage

### Tab 1: Check Article

1. **Select Input Mode**:
   - **Paste Text**: Copy-paste article content directly
   - **Enter URL**: Provide a URL to the article

2. **Analyze**:
   - Click the "Analyze" button
   - Wait for the loading spinner (shows "Analyzing credibility signals...")
   - Results appear automatically

3. **Review Results**:
   - Check the verdict badge at the top
   - Review confidence and sentiment labels
   - Examine score bars for probability breakdown
   - Read the AI-generated summary
   - Check red flags and credibility signals
   - (Text mode only) Review highlighted text with legend

4. **Clear**:
   - Click "Clear" to reset the form and start a new analysis

### Tab 2: History

- View all previous analyses (up to 20 stored)
- Click any history item to re-display its full analysis
- See verdict, scores, snippet, and timestamp for each analysis
- "Clear All" button removes all history

## Technology Stack

- **React 19**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling framework
- **Anthropic Claude API**: AI analysis engine
- **localStorage**: Client-side data persistence

## Project Structure

```
Fake News detection/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Minimal CSS (Tailwind-based)
│   ├── index.css        # Global styles and Tailwind directives
│   ├── main.jsx         # React entry point
├── .env.local           # Environment variables (local)
├── tailwind.config.js   # Tailwind configuration
├── postcss.config.js    # PostCSS configuration
├── vite.config.js       # Vite configuration
└── package.json         # Dependencies and scripts
```

## API Integration

The app communicates with Anthropic's API endpoint:
```
https://api.anthropic.com/v1/messages
```

### Request Format
- **Model**: `claude-sonnet-4-20250514`
- **Max Tokens**: 1024
- **Response Format**: JSON object with analysis results

### Response Fields
- `verdict`: REAL, FAKE, or UNCERTAIN
- `realScore`: 0-100 percentage
- `fakeScore`: 0-100 percentage
- `confidence`: High, Medium, or Low
- `sentiment`: Content tone classification
- `suspiciousWords`: Array of potentially misleading words
- `positiveIndicators`: Array of credibility indicators
- `redFlags`: Array of detected issues
- `greenFlags`: Array of positive signals
- `summary`: Plain English explanation

## Styling

All styling uses **Tailwind CSS utility classes** exclusively:
- Dark theme with `slate-950` background
- Semantic colors: green for real, red for fake, amber for uncertain
- Smooth animations and transitions
- Mobile-responsive grid layouts
- Animated loading spinner and fade-in effects

## State Management

Uses only React hooks (no external state libraries):
- `useState`: Component state
- `useEffect`: Side effects and localStorage sync
- localStorage key: `fnc_history`
- History cap: 20 items (newest first)

## Error Handling

- User-friendly error messages displayed in red cards
- Graceful fallback when API fails
- Input validation (empty check)
- JSON parsing error handling
- Missing field validation

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lightweight bundle size
- Lazy-loaded styles via PostCSS + Tailwind
- Efficient re-renders with React 19
- localStorage for instant history loading
- Animated score bars with CSS transitions

## Future Enhancements

Potential features for future versions:
- Export analysis as PDF
- Source citation tracking
- Fact-checking database integration
- Multi-language support
- API rate limiting display
- Advanced analytics dashboard

## Troubleshooting

### API Key Not Working
- Verify API key is correct in `.env.local`
- Check API key permissions in Anthropic console
- Restart dev server after updating `.env.local`

### Styles Not Loading
- Clear cache: `npm run dev -- --force`
- Check Tailwind config includes all files
- Verify Tailwind CSS is installed: `npm ls tailwindcss`

### History Not Persisting
- Check if localStorage is enabled in browser
- Try clearing browser cache and restarting
- Verify quota isn't exceeded (typically 5-10MB per site)

## License

This project is created for educational and demonstration purposes.

## Support

For issues or questions, please refer to:
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Anthropic API Docs](https://docs.anthropic.com/)

