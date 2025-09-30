/**
 * Mock Server Fixture
 * Automatically starts and stops the mock API server for tests
 */
import { test as base, expect } from '@playwright/test';
import { spawn, ChildProcess } from 'child_process';
import { URLS } from '../constants';

type MockServerFixtures = {
  mockServer: {
    baseUrl: string;
  };
};

let serverProcess: ChildProcess | null = null;

async function startServer(): Promise<void> {
  if (serverProcess) return; // Server is already running
  
  console.log('Starting mock API server...');
  
  // Kill any existing server on port 3001
  try {
    require('child_process').execSync('pkill -f "json-server" 2>/dev/null || true', { stdio: 'ignore' });
    await new Promise(resolve => setTimeout(resolve, 500)); // Wait a bit
  } catch (e) {
    // Ignore errors
  }

  return new Promise((resolve, reject) => {
    serverProcess = spawn('npm', ['run', 'mock-api'], {
      stdio: ['ignore', 'pipe', 'ignore'],
      cwd: process.cwd()
    });

    let resolved = false;

    serverProcess.stdout?.on('data', (data) => {
      if (data.toString().includes('JSON Server started') && !resolved) {
        resolved = true;
        console.log('Mock server started successfully');
        setTimeout(resolve, 1000); // Give it a moment to be ready
      }
    });

    serverProcess.on('error', (error) => {
      if (!resolved) {
        resolved = true;
        reject(error);
      }
    });

    // Timeout after 10 seconds
    setTimeout(() => {
      if (!resolved) {
        resolved = true;
        reject(new Error('Server start timeout'));
      }
    }, 10000);
  });
}

async function stopServer(): Promise<void> {
  if (serverProcess) {
    console.log('Stopping mock server...');
    serverProcess.kill('SIGTERM');
    serverProcess = null;
  }
}

export const test = base.extend<MockServerFixtures>({
  mockServer: async ({}, use) => {
    await startServer();
    
    await use({
      baseUrl: URLS.API.BASE
    });
  }
});

// Cleanup on exit
process.on('exit', () => {
  if (serverProcess) serverProcess.kill('SIGKILL');
});

process.on('SIGINT', () => {
  stopServer().then(() => process.exit(0));
});

export { expect };