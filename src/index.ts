import { config } from './config';
import { logger } from './utils/logger';
import { fetchNpmStats } from './services/npmService';
import { fetchGithubStats, fetchProfileViews } from './services/githubService';
import { buildSlackMessage, sendToSlack, sendAlertToSlack } from './services/slackService';
import { generateSummary } from './services/aiService';
import { checkTokenHealth } from './services/tokenService';

export const run = async () => {
  try {
    logger.info("Starting Daily Stats Bot...");
    
    const npmStats = await fetchNpmStats(config.npmPackages);
    const githubStats = await fetchGithubStats(config.githubRepos);
    const profileStats = await fetchProfileViews(config.githubUsername);
    
    const aiSummary = await generateSummary(npmStats, githubStats, profileStats, config.geminiApiKey, config.groqApiKey);
    
    const message = buildSlackMessage(npmStats, githubStats, profileStats, aiSummary);
    
    await sendToSlack(config.slackWebhookUrl, message);

    // Token Monitor Logic
    const tokenHealth = checkTokenHealth(config.linkedinTokenExpiresAt);
    if (tokenHealth.status === 'WARNING' || tokenHealth.status === 'EXPIRED') {
      const alertMsg = `🚨 *URGENT: SMM-BOT LinkedIn Token expires in ${tokenHealth.daysRemaining} days!* 🚨\n\nPlease generate a new token immediately, or the automated marketing pipeline will break.`;
      await sendAlertToSlack(config.slackAlertsWebhookUrl, alertMsg);
    }
    
    logger.info("Bot finished successfully.");
  } catch (error: unknown) {
    logger.error(`Critical error running bot: ${(error as Error).message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  run();
}
