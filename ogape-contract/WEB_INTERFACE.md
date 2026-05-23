# OG APE Web Interface

This directory now includes a web interface for the OG APE Solana smart contract project, integrated with Vercel Web Analytics.

## Features

- 📊 **Vercel Web Analytics** - Track page views and user interactions
- 🎨 **Modern UI** - Clean, responsive design
- 🚀 **Fast Build** - Powered by Vite
- 📦 **Production Ready** - Optimized for deployment

## Project Structure

```
ogape-contract/
├── public/              # Web interface source files
│   ├── index.html      # Main HTML page
│   └── app.js          # JavaScript with Analytics integration
├── dist/               # Build output (generated)
├── vite.config.js      # Vite configuration
├── vercel.json         # Vercel deployment configuration
└── package.json        # Dependencies and scripts
```

## Setup

### Install Dependencies

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates optimized files in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Vercel Web Analytics

The project is integrated with Vercel Web Analytics following the official quickstart guide.

### Implementation Details

1. **Package Installed**: `@vercel/analytics@^2.0.1`
2. **Integration Method**: Using the `inject()` function from `@vercel/analytics`
3. **Location**: `public/app.js`

### Code Integration

```javascript
import { inject } from '@vercel/analytics';

// Initialize analytics
inject();
```

### Enabling Analytics

To enable analytics in production:

1. Deploy the project to Vercel
2. Go to your project dashboard on Vercel
3. Navigate to the "Analytics" tab
4. Enable Web Analytics
5. Analytics will automatically start tracking once enabled

## Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Enable Analytics**:
   - Go to your project on the Vercel dashboard
   - Click on "Analytics" in the sidebar
   - Enable Web Analytics

The `vercel.json` configuration is already set up for proper deployment.

## Smart Contract Information

This web interface provides information about the OG APE Solana smart contract:

- **Network**: Mainnet
- **Program ID**: CYCevzcYffJ7PK2fRTfJidsRa9eNF8XcMSdM2vvjijWR

## Technical Stack

- **Build Tool**: Vite 8.x
- **Analytics**: Vercel Web Analytics 2.x
- **Blockchain**: Solana Web3.js 1.98.x
- **Framework**: Anchor (Rust)

## Notes

- The web interface is separate from the Solana smart contract
- Smart contract files remain in `programs/ogape/`
- Build artifacts (`dist/`) are excluded from version control
- Analytics only work in production when deployed to Vercel
