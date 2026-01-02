#!/usr/bin/env node

/**
 * ============================================================================
 * Next.js Security Configuration Validator
 * ============================================================================
 * Purpose: Validate security settings in Next.js configuration
 * Usage: node validate-security-config.js
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');

console.log('============================================');
console.log('🔒 Next.js Security Configuration Validator');
console.log('============================================\n');

let exitCode = 0;

// ==================== Check next.config.ts ====================
const nextConfigPath = path.join(process.cwd(), 'next.config.ts');

if (!fs.existsSync(nextConfigPath)) {
  console.log('❌ next.config.ts not found!');
  process.exit(1);
}

console.log('📄 Reading next.config.ts...');
const configContent = fs.readFileSync(nextConfigPath, 'utf8');

// ==================== Security Headers Check ====================
console.log('\n🛡️ Checking Security Headers Configuration...');

const requiredHeaders = [
  { name: 'X-Frame-Options', recommended: 'DENY or SAMEORIGIN' },
  { name: 'X-Content-Type-Options', recommended: 'nosniff' },
  { name: 'X-XSS-Protection', recommended: '1; mode=block' },
  { name: 'Referrer-Policy', recommended: 'strict-origin-when-cross-origin' },
  { name: 'Permissions-Policy', recommended: 'geolocation=(), microphone=()' },
];

let headersConfigured = false;
if (configContent.includes('headers()') || configContent.includes('headers:')) {
  headersConfigured = true;
  console.log('✅ Headers configuration found');
  
  requiredHeaders.forEach(header => {
    if (configContent.includes(header.name)) {
      console.log(`  ✅ ${header.name} configured`);
    } else {
      console.log(`  ⚠️  ${header.name} missing (recommended: ${header.recommended})`);
    }
  });
} else {
  console.log('❌ No headers configuration found!');
  console.log('   Add headers() async function to next.config.ts');
  exitCode = 1;
}

// ==================== CSP Check ====================
console.log('\n🔐 Checking Content Security Policy...');

if (configContent.includes('Content-Security-Policy')) {
  console.log('✅ Content-Security-Policy configured');
  
  // Check for unsafe directives
  if (configContent.includes("'unsafe-inline'")) {
    console.log('  ⚠️  Warning: unsafe-inline detected (security risk)');
  }
  if (configContent.includes("'unsafe-eval'")) {
    console.log('  ⚠️  Warning: unsafe-eval detected (security risk)');
  }
} else {
  console.log('⚠️  Content-Security-Policy not configured');
  console.log('   Recommended: Add CSP headers for XSS protection');
}

// ==================== Strict Mode Check ====================
console.log('\n⚙️ Checking React Strict Mode...');

if (configContent.includes('reactStrictMode: true')) {
  console.log('✅ React Strict Mode enabled');
} else {
  console.log('⚠️  React Strict Mode not enabled');
  console.log('   Recommended: Enable for development-time warnings');
}

// ==================== Output Configuration Check ====================
console.log('\n📦 Checking Output Configuration...');

if (configContent.includes("output: 'standalone'")) {
  console.log('✅ Standalone output configured (good for Docker/production)');
} else if (configContent.includes("output:")) {
  console.log('ℹ️  Custom output configuration detected');
} else {
  console.log('ℹ️  Default output configuration');
}

// ==================== Check tsconfig.json ====================
console.log('\n🔨 Checking TypeScript Configuration...');

const tsconfigPath = path.join(process.cwd(), 'tsconfig.json');

if (fs.existsSync(tsconfigPath)) {
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  const compilerOptions = tsconfig.compilerOptions || {};
  
  const securityOptions = {
    'strict': 'Enables all strict type checking options',
    'noImplicitAny': 'Raises error on expressions with implied any type',
    'strictNullChecks': 'Enables strict null checking',
    'noUnusedLocals': 'Reports errors on unused local variables',
    'noUnusedParameters': 'Reports errors on unused parameters',
  };
  
  Object.entries(securityOptions).forEach(([option, description]) => {
    if (compilerOptions[option] === true) {
      console.log(`  ✅ ${option}: enabled`);
    } else {
      console.log(`  ⚠️  ${option}: not enabled (${description})`);
    }
  });
} else {
  console.log('⚠️  tsconfig.json not found');
}

// ==================== Check Environment Variables ====================
console.log('\n🔑 Checking Environment Variable Configuration...');

const envExample = path.join(process.cwd(), '.env.example');
const envLocal = path.join(process.cwd(), '.env.local');
const envProduction = path.join(process.cwd(), '.env.production');

if (fs.existsSync(envExample)) {
  console.log('✅ .env.example found (good for documentation)');
} else {
  console.log('ℹ️  .env.example not found (recommended for team documentation)');
}

if (fs.existsSync(envLocal)) {
  console.log('⚠️  .env.local found (ensure it\'s in .gitignore!)');
  
  // Check if .gitignore includes .env.local
  const gitignorePath = path.join(process.cwd(), '.gitignore');
  if (fs.existsSync(gitignorePath)) {
    const gitignore = fs.readFileSync(gitignorePath, 'utf8');
    if (gitignore.includes('.env.local')) {
      console.log('  ✅ .env.local is in .gitignore');
    } else {
      console.log('  ❌ .env.local NOT in .gitignore (security risk!)');
      exitCode = 1;
    }
  }
}

// ==================== Summary ====================
console.log('\n============================================');

if (exitCode === 0) {
  console.log('✅ Security configuration validation passed!');
} else {
  console.log('⚠️  Security configuration has issues - please review');
}

console.log('============================================\n');

process.exit(exitCode);
