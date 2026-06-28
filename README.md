# 📊 Project Stats Bot

p
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D%2020.0.0-brightgreen)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> An enterprise-grade, serverless Slack bot that automatically tracks daily/total downloads for NPM packages, GitHub Releases (Homebrew taps), and GitHub Profile views, complete with an AI-generated executive summary.

---

## 📑 Table of Contents
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Local Setup](#local-setup)
- [Configuration](#configuration)
- [Available Scripts](#available-scripts)
- [Deployment (CI/CD)](#deployment-cicd)
- [Contributing](#contributing)
- [License](#license)

---

## 🏗 Architecture
This project is built with modern enterprise standards:
- **TypeScript**: Strict type-checking for runtime safety.
- **Jest**: Comprehensive unit testing framework.
- **ESLint & Prettier**: Automated code linting and formatting.
- **Winston**: Structured, timestamped, level-based logging.
- **AI Integration**: Built-in support for zero-dependency API calls to Gemini and Groq for analytical summaries.
- **GitHub Actions**: Fully automated, serverless CI/CD pipeline and cron job scheduling.

---

## 📦 Prerequisites
- **Node.js**: `v20.0.0` or higher (An `.nvmrc` is included).
- **npm**: `v10.0.0` or higher.

---

## 🚀 Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
   cd YOUR_REPO
   ```

2. **Set the Node version:**
   ```bash
   nvm use
   ```

3. **Install dependencies:**
   ```bash
   npm ci
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   ```

---

## ⚙️ Configuration

Populate your `.env` file (for local development) with the following variables. In production, these are split into **GitHub Secrets** and **GitHub Variables** for maximum maintainability.

### GitHub Secrets (Encrypted)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `SLACK_WEBHOOK_URL` | **(Required)** The webhook URL for the main stats channel. | `https://hooks.slack.com/...` |
| `SLACK_ALERTS_WEBHOOK_URL` | **(Required)** The webhook URL for urgent token expiration alerts. | `https://hooks.slack.com/...` |
| `GEMINI_API_KEY` | *(Optional)* Google Gemini API Key for AI summary generation. | `AIza...` |
| `GROQ_API_KEY` | *(Optional)* Groq API Key (Llama3) for AI summary generation. | `gsk_...` |

### GitHub Variables (Plaintext)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `NPM_PACKAGES` | Comma-separated list of NPM packages to track. | `agenticscope, express` |
| `GH_REPOS` | Comma-separated list of GitHub repositories to track release assets. | `jessn-dev/sprout` |
| `GH_USERNAME` | GitHub username to track profile views. | `jessn-dev` |
| `LINKEDIN_TOKEN_EXPIRES_AT` | The YYYY-MM-DD expiration date of the smm-bot LinkedIn token. | `2026-08-27` |
| `FACEBOOK_TOKEN_EXPIRES_AT` | The YYYY-MM-DD expiration date of the smm-bot Facebook token. | `2026-08-27` |

---

## 🛠 Available Scripts

In the project directory, you can run:

### `npm start`
Compiles the TypeScript and runs the bot locally. It automatically loads variables from your `.env` file.

### `npm run build`
Compiles the TypeScript source code into the `dist/` directory for production execution.

### `npm run lint`
Runs ESLint against the `src/` directory to catch code quality and formatting issues.

### `npm test`
Executes the Jest test suite.

---

## ☁️ Deployment (CI/CD)

This project uses **GitHub Actions** as a serverless execution environment. The cron job triggers automatically every day at `13:00 UTC`.

### Setup Instructions:
1. Push this code to your GitHub repository.
2. Navigate to **Settings > Secrets and variables > Actions**.
3. Under **Secrets**, add:
   - `SLACK_WEBHOOK_URL`
   - `SLACK_ALERTS_WEBHOOK_URL`
   - `GEMINI_API_KEY` (Optional)
   - `GROQ_API_KEY` (Optional)
4. Under **Variables**, add:
   - `NPM_PACKAGES`
   - `GH_REPOS`
   - `GH_USERNAME`
   - `LINKEDIN_TOKEN_EXPIRES_AT` (Format: YYYY-MM-DD)
   - `FACEBOOK_TOKEN_EXPIRES_AT` (Format: YYYY-MM-DD)

*The Action will lint, test, build, and run the code daily, and alert you 5 days before any of your social media tokens expire.*

---

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! 
Feel free to check [issues page](https://github.com/YOUR_USERNAME/YOUR_REPO/issues).

---

## 📝 License
Copyright © 2026.
This project is [MIT](https://opensource.org/licenses/MIT) licensed.
