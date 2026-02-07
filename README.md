# 📈 Forex Calculator - React Application

A professional forex position sizing and risk management calculator built with React and Vite.

## ✨ Features

- 💰 Position sizing calculator
- 📊 Risk/Reward ratio analysis
- 🎯 Multiple trading instruments (Forex, Indices, Commodities)
- 📱 Responsive design
- 🎨 Professional financial newspaper theme
- ⚡ Fast performance with Vite

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
cd forex-calculator-react
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
forex-calculator-react/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Masthead.jsx   # Header component
│   │   ├── TradeForm.jsx  # Form component
│   │   ├── Sidebar.jsx    # Results sidebar
│   │   └── Ticker.jsx     # Ticker component
│   ├── hooks/             # Custom React hooks
│   │   └── useForexCalculator.js
│   ├── utils/             # Utility functions
│   │   └── calculations.js
│   ├── App.jsx            # Main App component
│   ├── App.css            # Styles
│   └── main.jsx           # Entry point
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 How to Use

1. Select your **Trading Instrument** (e.g., EUR/USD, Gold, S&P 500)
2. Enter your **Account Balance**
3. Set your **Risk Amount** (how much you're willing to lose)
4. Input your **Entry Level** (entry price)
5. Set your **Stop Level** (stop-loss price)
6. Set your **Target Level** (take-profit price)
7. Click **"Compute Position"**
8. View your results:
   - Recommended lot size
   - Risk capital
   - Profit target
   - Risk/Reward ratio
   - Per pip value

## 🛠️ Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📦 Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

## 🚀 Deployment

You can deploy to:
- **Vercel**: `npm i -g vercel && vercel`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Use `gh-pages` package

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `src/App.css`:
```css
:root {
  --paper: #f5f1e8;
  --ink: #1a1a1a;
  --orange: #ff6b35;
  --green: #2d6a4f;
  --red: #c1121f;
  /* ... */
}
```

### Adding Trading Instruments
Edit `src/components/TradeForm.jsx` and add new options in the select dropdown.

## 📚 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool
- **CSS3** - Styling
- **JavaScript ES6+** - Logic

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Built with ❤️ for forex traders

---

**Happy Trading! 📈💰**