/**
 * MCP Server: LinkedIn
 *
 * Provides tools for:
 * - Fetching user profile via LinkedIn Marketing API
 * - Fetching user posts (shares/articles)
 *
 * Auth: OAuth 2.0 authorization code flow
 */

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const server = new McpServer({
  name: 'mcp-linkedin',
  version: '0.1.0',
});

server.tool('get_profile', 'Fetch the authenticated user LinkedIn profile', {}, async () => {
  // TODO: Use access token to call LinkedIn API
  return {
    content: [{ type: 'text' as const, text: JSON.stringify({ status: 'not_implemented' }) }],
  };
});

server.tool(
  'get_posts',
  'Fetch recent posts by the authenticated LinkedIn user',
  { limit: z.number().optional().describe('Max posts to fetch (default 100)') },
  async ({ limit }) => {
    // TODO: Fetch posts via LinkedIn Marketing API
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
