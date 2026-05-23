// Import Vercel Analytics from node_modules
// This will be bundled by your build tool (e.g., Vite, webpack, etc.)
import { inject } from '@vercel/analytics';

// Initialize analytics
inject();

console.log('OG APE Contract page loaded with Vercel Analytics');
