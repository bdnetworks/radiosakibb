import { notFound } from 'next/navigation'
import { Studio } from 'sanity'

import config from '../../../sanity.config'

export function GET() {
  // Use next-sanity to handle CORS headers and other nice things
  return new Response(null, {
    status: 200,
    headers: {
      // Enough security to break most bots
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

export default function StudioPage() {
  //  Supports the same props as `import {Studio} from 'sanity'`
  return <Studio config={config} />
}
