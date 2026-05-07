import { createClient } from 'next-sanity';

export const client = createClient({
  projectId: 'tthq9l5e',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
});