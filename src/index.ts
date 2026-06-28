import { config } from './config';
import { logger } from './utils/logger';
import { fetchNpmStats } from './services/npmService';
import { fetchGithubStats, fetchProfileViews } from './services/githubService';
import { buildSlackMessage, sendToSlack } from './services/slackService';
import { generateSummary } from './services/aiService';

export const run = async () => {
  try {
    logger.info("Starting Daily Stats Bot...");
    
    const npmStats = await fetchNpmStats(config.npmPackages);
    const githubStats = await fetchGithubStats(config.githubRepos);
    const profileStats = await fetchProfileViews(config.githubUsername);
    
    const aiSummary = await generateSummary(npmStats, githubStats, profileStats, config.geminiApiKey, config.groqApiKey);
    
    const message = buildSlackMessage(npmStats, githubStats, profileStats, aiSummary);
    
    await sendToSlack(config.slackWebhookUrl, message);
    
    logger.info("Bot finished successfully.");
  } catch (error: unknown) {
    logger.error(`Critical error running bot: ${(error as Error).message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  run();
}
