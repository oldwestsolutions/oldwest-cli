# OldWest CLI

Command-line interface for OldWest developers and contributors.

## Installation

```bash
npm install -g @oldwest/cli
# or
npx @oldwest/cli --help
```

## Commands

```bash
# Authentication
oldwest login                    # Login via GitHub OAuth
oldwest logout                   # Clear session
oldwest whoami                   # Show current user

# Development
oldwest dev start                # Start local development stack
oldwest dev stop                 # Stop local stack
oldwest dev logs                 # View service logs
oldwest dev seed                 # Seed development data

# Contributions
oldwest contrib list             # List your contributions
oldwest contrib status <id>      # Check contribution status

# Rewards
oldwest reward list              # List pending/completed rewards
oldwest reward approve <id>      # Approve reward (maintainers)
oldwest wallet link              # Link EtherBranch wallet
oldwest wallet status            # Show linked wallets

# Repository
oldwest repo create              # Scaffold new OldWest repo
oldwest repo sync                # Sync org defaults

# Donations
oldwest donate create            # Create donation address
oldwest donate history           # View donation history

# RFC
oldwest rfc new                  # Create new RFC from template
oldwest rfc list                 # List RFCs by status
```

## Configuration

Config stored in `~/.oldwest/config.json`:

```json
{
  "apiUrl": "https://api.oldwest.dev",
  "etherbranchUrl": "https://etherbranch.io",
  "defaultRepo": "oldwest-web"
}
```

## Development

```bash
git clone https://github.com/oldwest/oldwest-cli.git
cd oldwest-cli
npm install
npm run dev -- --help
```

## Architecture

Built with:
- [Commander.js](https://github.com/tj/commander.js) — CLI framework
- [Inquirer.js](https://github.com/SBoudrias/Inquirer.js) — Interactive prompts
- [Chalk](https://github.com/chalk/chalk) — Terminal styling
- [Ora](https://github.com/sindresorhus/ora) — Spinners

```
src/
├── commands/       # Command implementations
├── lib/            # API client, auth, config
└── index.ts        # Entry point
```
