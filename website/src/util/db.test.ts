import { expect, test } from 'vite-plus/test';
import { onRequest } from '../routes/plugin@!db';
import { getDB } from './db';

test('the request plugin initializes the D1 relational query builders', async () => {
  const platform = { env: { dimensions: {} } };
  await onRequest({ platform } as unknown as Parameters<typeof onRequest>[0]);

  // Compile representative route queries without contacting a live database.
  const { users, userPortals } = getDB().query;
  expect(users.findFirst().toSQL().sql).toContain('from "user"');
  expect(userPortals.findMany().toSQL().sql).toContain('from "user_portals"');
});
