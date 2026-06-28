import { describe, it, expect } from '@jest/globals';
import { buildSlackMessage } from '../slackService';
import { GithubStats } from '../githubService';

describe('slackService', () => {
  it('should correctly format a slack message', () => {
    const mockNpmStats = [
      { packageName: 'agenticscope', downloadsLastDay: 150, downloadsTotal: 1500 }
    ];
    const githubStats = [{ repo: 'jessn-dev/sprout', downloads: 200 }];

    const message = buildSlackMessage(mockNpmStats, githubStats);

    expect(message).toContain('agenticscope');
    expect(message).toContain('150 daily downloads (1,500 total)');
    expect(message).toContain('jessn-dev/sprout');
    expect(message).toContain('200 total downloads');
  });

  it('should handle errors gracefully', () => {
    const mockNpmStats = [
      { packageName: 'agenticscope', downloadsLastDay: null, downloadsTotal: null, error: 'API Error' }
    ];
    const githubStats: GithubStats[] = [];

    const message = buildSlackMessage(mockNpmStats, githubStats);

    expect(message).toContain('Error (API Error)');
  });
});
