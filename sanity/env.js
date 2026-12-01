// Env for the Next.js app (server + browser). The Studio and CLI read the
// SANITY_STUDIO_* variables instead — see sanity.config.js / sanity.cli.js.
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-02-19'

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID',
)

export const dataset = assertValue(
  process.env.NEXT_PUBLIC_SANITY_DATASET,
  'Missing environment variable: NEXT_PUBLIC_SANITY_DATASET',
)

function assertValue(value, errorMessage) {
  if (value === undefined) throw new Error(errorMessage)
  return value
}
