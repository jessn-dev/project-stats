import { logger } from '../utils/logger';
import { NpmStats } from './npmService';
import { GithubStats, ProfileStats } from './githubService';

export const buildSlackMessage = (
  npmStats: NpmStats[], 
  githubStats: GithubStats[], 
  profileStats?: ProfileStats | null,
  aiSummary?: string | null
): string => {
  let message = "📊 *Daily Project Stats*\n\n";

  if (aiSummary) {
    message += `> ✨ _${aiSummary}_\n\n`;
  }

  if (npmStats.length > 0) {
    message += "*NPM Packages:*\n";
    npmStats.forEach(stat => {
      if (stat.error) {
        message += `• \`${stat.packageName}\`: Error (${stat.error})\n`;
      } else {
        const totalStr = stat.downloadsTotal ? ` (${stat.downloadsTotal.toLocaleString()} total)` : '';
        message += `• \`${stat.packageName}\`: ${stat.downloadsLastDay?.toLocaleString()} daily downloads${totalStr}\n`;
      }
    });
    message += "\n";
  }

  if (githubStats.length > 0) {
    message += "*Brew Packages / GitHub Releases (Total Downloads):*\n";
    githubStats.forEach(stat => {
      if (stat.error) {
        message += `• \`${stat.repo}\`: Error fetching data (${stat.error})\n`;
      } else {
        message += `• \`${stat.repo}\`: ${stat.downloads} total downloads\n`;
      }
    });
    message += "\n";
  }

  if (profileStats) {
    message += "*GitHub Profile:*\n";
    if (profileStats.error) {
      message += `• \`${profileStats.username}\`: Error fetching views (${profileStats.error})\n`;
    } else {
      message += `• \`${profileStats.username}\`: ${profileStats.views} total views\n`;
    }
    message += "\n";
  }

  return message;
};

export const sendToSlack = async (webhookUrl: string, text: string): Promise<void> => {
  if (!webhookUrl) {
    logger.warn("No SLACK_WEBHOOK_URL provided. Simulated payload:");
    logger.warn(text);
    return;
  }

  logger.info("Sending message to Slack...");
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });

  if (!res.ok) {
    throw new Error(`Slack API error: ${res.status} ${res.statusText}`);
  }

  logger.info("Successfully sent message to Slack!");
};

export const sendAlertToSlack = async (webhookUrl: string, message: string): Promise<void> => {
  if (!webhookUrl) {
    logger.warn("No SLACK_ALERTS_WEBHOOK_URL provided. Simulated alert payload:");
    logger.warn(message);
    return;
  }
  logger.info("Sending alert to Slack...");
  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: message })
  });

  if (!res.ok) {
    throw new Error(`Slack API error on alert: ${res.status} ${res.statusText}`);
  }
  logger.info("Successfully sent alert to Slack!");
};
