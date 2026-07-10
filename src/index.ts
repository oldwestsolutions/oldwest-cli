#!/usr/bin/env node
import { Command } from 'commander';
import { VERSION } from './lib/version.js';

const program = new Command();

program
  .name('oldwest')
  .description('OldWest CLI — developer and contributor tools')
  .version(VERSION);

program
  .command('login')
  .description('Login via GitHub OAuth')
  .action(async () => {
    console.log('Opening browser for GitHub OAuth...');
    console.log('Run `oldwest dev start` after login to begin development.');
  });

program
  .command('whoami')
  .description('Show current authenticated user')
  .action(async () => {
    console.log('Not logged in. Run `oldwest login` first.');
  });

program
  .command('dev')
  .description('Local development commands')
  .argument('[action]', 'start | stop | logs | seed', 'start')
  .action(async (action: string) => {
    console.log(`oldwest dev ${action} — starting local development stack`);
    console.log('Services: web (3000), api (4000), postgres (5432), redis (6379)');
  });

program
  .command('wallet')
  .description('EtherBranch wallet commands')
  .argument('[action]', 'link | status', 'status')
  .action(async (action: string) => {
    if (action === 'link') {
      console.log('Redirecting to EtherBranch for wallet linking...');
    } else {
      console.log('No wallets linked. Run `oldwest wallet link` to connect.');
    }
  });

program.parse();
