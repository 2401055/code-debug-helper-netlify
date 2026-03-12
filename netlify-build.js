#!/usr/bin/env node

/**
 * Netlify Build Helper Script
 * This script is called during the Netlify build process
 * It ensures all necessary files are in place and validates the build
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🔨 Netlify Build Helper Starting...\n');

// Check if required files exist
const requiredFiles = [
  'package.json',
  'vite.config.ts',
  'netlify.toml',
  'client/index.html',
  'server/_core/index.ts'
];

console.log('📋 Checking required files...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - NOT FOUND`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.error('\n❌ Some required files are missing!');
  process.exit(1);
}

console.log('\n✅ All required files found!\n');

// Check environment variables
console.log('🔐 Checking environment variables...');
const requiredEnvVars = ['OPENAI_API_KEY'];
let allEnvVarsSet = true;

requiredEnvVars.forEach(envVar => {
  if (process.env[envVar]) {
    console.log(`✅ ${envVar} is set`);
  } else {
    console.log(`⚠️  ${envVar} is not set (may be needed for runtime)`);
  }
});

console.log('\n✅ Build validation complete!\n');

// Create necessary directories
console.log('📁 Creating necessary directories...');
const dirs = [
  'netlify/functions',
  'dist',
  'dist/public'
];

dirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created ${dir}`);
  }
});

console.log('\n🎉 Build helper completed successfully!\n');
