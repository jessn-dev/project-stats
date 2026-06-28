import { logger } from '../utils/logger';

export interface NpmStats {
  packageName: string;
  downloadsLastDay: number | null;
  downloadsTotal: number | null;
  error?: string;
}

export const fetchNpmStats = async (packages: string[]): Promise<NpmStats[]> => {
  const stats: NpmStats[] = [];

  for (const pkg of packages) {
    try {
      logger.info(`Fetching NPM stats for ${pkg}...`);
      const resDaily = await fetch(`https://api.npmjs.org/downloads/point/last-day/${pkg}`);
      if (!resDaily.ok) {
        throw new Error(`HTTP error! status: ${resDaily.status}`);
      }
      const dataDaily = await resDaily.json();

      const resTotal = await fetch(`https://api.npmjs.org/downloads/point/2010-01-01:2030-01-01/${pkg}`);
      let downloadsTotal = null;
      if (resTotal.ok) {
        const dataTotal = await resTotal.json();
        downloadsTotal = dataTotal.downloads || null;
      }

      stats.push({
        packageName: pkg,
        downloadsLastDay: dataDaily.downloads || 0,
        downloadsTotal
      });
    } catch (error: unknown) {
      const err = error as Error;
      logger.error(`Error fetching NPM stats for ${pkg}: ${err.message}`);
      stats.push({ packageName: pkg, downloadsLastDay: null, downloadsTotal: null, error: err.message });
    }
  }

  return stats;
};
