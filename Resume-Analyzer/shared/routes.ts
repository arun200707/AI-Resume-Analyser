import { z } from 'zod';
import { analyzeRequestSchema, analyses } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  analyze: {
    method: 'POST' as const,
    path: '/api/analyze',
    input: analyzeRequestSchema,
    responses: {
      200: z.custom<typeof analyses.$inferSelect>(), // Returns the created analysis record
      400: errorSchemas.validation,
      500: errorSchemas.internal,
    },
  },
};
