// Build script to bundle Vercel Analytics for static HTML site
import { inject } from '@vercel/analytics';

// Initialize Vercel Analytics
inject({ mode: process.env.NODE_ENV === 'development' ? 'development' : 'production' });

console.log('Vercel Analytics initialized');
