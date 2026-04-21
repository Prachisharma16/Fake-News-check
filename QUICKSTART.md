# Quick Start Guide - Fake News Detection App

## 🚀 Getting Started in 3 Steps

### Step 1: Get Your API Key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up or log in
3. Create an API key in the dashboard
4. Copy the key

### Step 2: Configure Environment
Create a `.env.local` file in the project root and add:
```
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

### Step 3: Run the App
```bash
# Install dependencies (if not already done)
npm install

# Start development server
npm run dev

# Open http://localhost:5174 in your browser
```

---

## 📝 How to Use

### Analyzing an Article

**Tab 1: Check Article**

1. **Choose Input Mode:**
   - **Paste Text** - Copy-paste article content directly
   - **Enter URL** - Paste a link to an article

2. **Click Analyze** - The app will:
   - Show a loading spinner with "Analyzing credibility signals..."
   - Send the content to Claude for analysis
   - Display detailed results in ~3-5 seconds

3. **Review Results:**
   - 🟢 **REAL** - Likely authentic content
   - 🔴 **FAKE** - Likely misinformation
   - 🟡 **UNCERTAIN** - Inconclusive evidence
   - **Confidence Level** - How sure the AI is
   - **Sentiment** - Tone of the article
   - **Score Bars** - Real vs Fake probability
   - **Red Flags** - Suspicious elements found
   - **Green Flags** - Credibility indicators
   - **Highlighted Text** - Key words highlighted (text mode only)

### Managing History

**Tab 2: History**

- See all previous analyses (up to 20 stored)
- Click any result to view full analysis again
- Shows verdict, scores, snippet, and timestamp
- "Clear All" button to delete all history

---

## 🛠️ Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview the production build locally
npm run preview
```

The optimized bundle is created in the `dist/` folder (~200KB).

---

## 🔑 Environment Setup

### Creating `.env.local`

```bash
# Create the file (Windows PowerShell)
New-Item -Path ".env.local" -ItemType File

# Add your API key
Add-Content -Path ".env.local" -Value "VITE_ANTHROPIC_API_KEY=sk_xxx"
```

### Getting Your API Key

1. Visit [anthropic.com/console](https://console.anthropic.com)
2. Click "API Keys" in the left sidebar
3. Create a new API key
4. Copy the full key (starts with `sk_`)
5. Paste into `.env.local`

⚠️ **Security Note:** Never share or commit your API key. The `.env.local` file is in `.gitignore` by default.

---

## 📊 API Usage & Costs

- **Model**: Claude Sonnet 4 (claude-sonnet-4-20250514)
- **API Provider**: Anthropic
- **Cost**: Varies by API pricing (check [anthropic.com/pricing](https://anthropic.com/pricing))
- **Rate Limiting**: Depends on your API plan

### Typical Analysis:
- Input: ~100-1000 words
- Output: ~300-400 tokens
- Time: 2-5 seconds

---

## 🎨 Customization

### Changing Colors/Theme

Edit the Tailwind classes in `src/App.jsx`:
- Dark background: `bg-slate-950`
- Verdict colors: `text-green-300`, `text-red-300`, `text-amber-300`
- Buttons: `bg-blue-600`, `bg-red-600`, etc.

### Modifying Results Display

Edit the result card sections in `src/App.jsx` (lines 500-600) to change what's displayed.

---

## ❌ Troubleshooting

### "API Key Not Found"
- Restart dev server after creating `.env.local`
- Verify the key starts with `sk_`
- Check file is named `.env.local` (not `.env`)

### "Cannot find module"
```bash
# Clear node_modules and reinstall
rm -r node_modules
npm install
```

### Server won't start
```bash
# Check if port is in use
netstat -ano | findstr :5173

# Run on different port
npm run dev -- --port 3000
```

### Tailwind styles not loading
```bash
# Clear Vite cache and rebuild
npm run dev -- --force
```

---

## 📚 Key Files

```
Fake News detection/
├── src/App.jsx              ← Main component (700+ lines)
├── src/index.css            ← Tailwind directives
├── .env.local               ← API key (create this)
├── tailwind.config.js       ← Tailwind settings
├── vite.config.js           ← Build settings
└── package.json             ← Dependencies
```

---

## 🔗 Links

- [Vite Docs](https://vitejs.dev/)
- [React Docs](https://react.dev/)
- [Tailwind Docs](https://tailwindcss.com/)
- [Anthropic API Docs](https://docs.anthropic.com/)
- [Claude Models](https://docs.anthropic.com/models)

---

## 💡 Tips

1. **Test with various articles** to understand how the AI analyzes content
2. **Compare results** from different sources for the same topic
3. **Review red flags** to understand common misinformation patterns
4. **Export history** by copying from localStorage if needed
5. **Use URL mode** for real-time analysis of live articles

---

## 📞 Support

If you encounter issues:
1. Check the error message carefully
2. Review the Troubleshooting section above
3. Verify `.env.local` has your correct API key
4. Restart the dev server
5. Check the browser console for detailed errors (F12)

Good luck! 🚀
