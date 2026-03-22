/**
 * MCP Server: Twitter/X
 *
 * Provides tools for:
 * - Fetching user profile via X API v2
 * - Fetching user tweets
 *
 * Auth: OAuth 2.0 PKCE flow
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'mcp-twitter',
  version: '0.1.0',
});

server.tool('get_profile', 'Fetch the authenticated X/Twitter user profile', {}, async () => {
  // TODO: Use access token to call X API v2
  return {
    content: [{ type: 'text' as const, text: JSON.stringify({ status: 'not_implemented' }) }],
  };
});

server.tool(
  'get_tweets',
  'Fetch recent tweets by the authenticated user',
  { limit: z.number().optional().describe('Max tweets to fetch (default 100)') },
  async ({ limit }) => {
    // TODO: Fetch tweets via X API v2
    return {
      content: [
        {
          type: 'text' as const,
          text: JSON.stringify({ status: 'not_implemented', limit: limit ?? 100 }),
        },
      ],
    };
  },
);

export default server;
