import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' })

const ids = [
  '49ea217e-d756-4ff0-95cb-4da21922a453',
  'b147f440-b488-495a-9c20-decc097d2599',
]

for (const id of ids) {
  await client.delete(id)
  await client.delete(`drafts.${id}`).catch(() => {})
  console.log('deleted', id)
}