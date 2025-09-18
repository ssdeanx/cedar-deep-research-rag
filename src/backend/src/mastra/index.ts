import { Mastra } from '@mastra/core/mastra';
import { LibSQLStore } from '@mastra/libsql';
import { chatWorkflow } from './workflows/chatWorkflow';
import { apiRoutes } from './apiRegistry';
import { ragAgent } from './agents/ragAgent';
import { productRoadmapAgent } from './agents/productRoadmapAgent';
import { starterAgent } from './agents/starterAgent';
import { copywriterAgent } from './agents/copywriterAgent';
import { assistant } from './agents/assistant';
import { PinoLogger } from '@mastra/loggers';

const logger: PinoLogger = new PinoLogger({
  name: 'main-logger',
  level: 'info',
});


/**
 * Main Mastra configuration
 *
 * This is where you configure your agents, workflows, storage, and other settings.
 * The starter template includes:
 * - A basic agent that can be customized
 * - A chat workflow for handling conversations
 * - In-memory storage (replace with your preferred database)
 * - API routes for the frontend to communicate with
 */
export const mastra = new Mastra({
  agents: { starterAgent, productRoadmapAgent, ragAgent, copywriterAgent, assistant },
  workflows: { chatWorkflow },
  storage: new LibSQLStore({
    url: ':memory:',
  }),
  telemetry: {
    enabled: true,
  },
  server: {
    apiRoutes,
  },
  logger
});
