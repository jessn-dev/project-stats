import { logger } from '../utils/logger';

export interface GithubStats {
  repo: string;
  downloads: number | null;
  error?: string;
}

export const fetchGithubStats = async (repos: string[]): Promise<GithubStats[]> => {
  const stats: GithubStats[] = [];

  for (const repo of repos) {
    try {
      logger.info(`Fetching GitHub release stats for ${repo}...`);
      const res = await fetch(`https://api.github.com/repos/${repo}/releases`, {
        headers: { 'User-Agent': 'node.js-script' }
      });
      
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const releases: Array<{ assets: Array<{ download_count: number }> }> = await res.json();
      
      let totalDownloads = 0;
      releases.forEach((release) => {
        release.assets.forEach((asset) => {
          totalDownloads += asset.download_count;
        });
      });
      
      stats.push({ repo, downloads: totalDownloads });
    } catch (error: unknown) {
      const err = error as Error;
      logger.error(`Error fetching GitHub stats for ${repo}: ${err.message}`);
      stats.push({ repo, downloads: null, error: err.message });
    }
  }

  return stats;
};

export interface ProfileStats {
  username: string;
  views: number | null;
  error?: string;
}

export const fetchProfileViews = async (username: string): Promise<ProfileStats | null> => {
  if (!username) return null;
  
  try {
    logger.info(`Fetching GitHub profile views for ${username}...`);
    const res = await fetch(`https://komarev.com/ghpvc/?username=${username}`);
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const svg = await res.text();
    const matches = [...svg.matchAll(/>([0-9,]+)<\/text>/g)];
    
    if (matches.length > 0) {
      const views = parseInt(matches[matches.length - 1][1].replace(/,/g, ''), 10);
      return { username, views };
    }
    
    throw new Error("Could not parse views from SVG");
  } catch (error: unknown) {
    const err = error as Error;
    logger.error(`Error fetching profile views for ${username}: ${err.message}`);
    return { username, views: null, error: err.message };
  }
};
