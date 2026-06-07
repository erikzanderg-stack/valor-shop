/**
 * Vercel Web Analytics Initialization
 * This script imports and initializes the Vercel Analytics package
 */

// Import the inject function from @vercel/analytics
import { inject } from '../node_modules/@vercel/analytics/dist/index.mjs';

// Initialize Vercel Analytics
inject({
  mode: 'auto',
  debug: false
});
