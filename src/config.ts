export interface AppConfig {
  slackWebhookUrl: string;
  slackAlertsWebhookUrl: string;
  linkedinTokenExpiresAt: string;
  facebookTokenExpiresAt: string;
  npmPackages: string[];
  githubRepos: string[];
  githubUsername: string;
  geminiApiKey: string;
  groqApiKey: string;
}

export const getConfig = (): AppConfig => {
  const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!slackWebhookUrl) {
    console.warn("WARNING: SLACK_WEBHOOK_URL is not set. Messages will be logged but not sent.");
  }

  const npmPackagesRaw = process.env.NPM_PACKAGES || '';
  const githubReposRaw = process.env.GITHUB_REPOS || '';
  const githubUsername = process.env.GITHUB_USERNAME || '';

  return {
    slackWebhookUrl: slackWebhookUrl || '',
    slackAlertsWebhookUrl: process.env.SLACK_ALERTS_WEBHOOK_URL || '',
    linkedinTokenExpiresAt: process.env.LINKEDIN_TOKEN_EXPIRES_AT || '',
    facebookTokenExpiresAt: process.env.FACEBOOK_TOKEN_EXPIRES_AT || '',
    npmPackages: npmPackagesRaw ? npmPackagesRaw.split(',').map(p => p.trim()).filter(Boolean) : [],
    githubRepos: githubReposRaw ? githubReposRaw.split(',').map(p => p.trim()).filter(Boolean) : [],
    githubUsername,
    geminiApiKey: process.env.GEMINI_API_KEY || '',
    groqApiKey: process.env.GROQ_API_KEY || '',
  };
};

export const config = getConfig();
