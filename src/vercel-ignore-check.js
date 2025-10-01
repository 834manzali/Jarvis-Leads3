// Vercel ignore build check for frontend-only deployment
// This script ensures we're building a frontend-only React app without Supabase

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

try {
  console.log('🔍 Checking project configuration...');
  
  // Force frontend-only mode
  process.env.DISABLE_SUPABASE = 'true';
  process.env.FRONTEND_ONLY = 'true';
  process.env.NO_SUPABASE = 'true';
  
  console.log('✅ Frontend-only mode enabled');
  console.log('🚫 Supabase integration disabled');
  
  // Get the current commit message if available
  try {
    const commitMessage = execSync('git log -1 --pretty=%B').toString().trim();
    
    // Skip build for documentation-only changes
    if (commitMessage.includes('[skip-build]') || 
        commitMessage.includes('[docs-only]') ||
        commitMessage.includes('README')) {
      console.log('🚫 Skipping build - documentation changes only');
      process.exit(0);
    }
  } catch (gitError) {
    console.log('⚠️ Git not available, proceeding with build');
  }
  
  // Continue with build
  console.log('✅ Proceeding with frontend-only build');
  process.exit(1);
} catch (error) {
  // If there's any error, proceed with build to be safe
  console.log('⚠️ Error in ignore check, proceeding with build');
  console.error(error.message);
  process.exit(1);
}