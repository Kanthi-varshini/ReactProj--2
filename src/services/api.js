// ── api.js ──────────────────────────────────────────────────────────────────
// Fetches sample data from dummyjson.com/products and maps to job applications.

import { PLATFORMS, STATUSES, LOCATIONS, uid } from '../utils/helpers'
import { format, subDays } from 'date-fns'

/** Maps a dummyjson product to a job application object */
function mapProductToJob(product, index) {
  const statusIndex  = index % STATUSES.length
  const platformIdx  = index % PLATFORMS.length
  const locationIdx  = index % LOCATIONS.length
  const daysAgo      = Math.floor(Math.random() * 90) + 1

  // Derive a company domain from the product brand or title
  const brand   = (product.brand || product.title || 'company').toLowerCase()
  const domain  = brand.replace(/[^a-z0-9]/g, '') + '.com'

  return {
    id:            uid(),
    company:       product.brand || product.title.split(' ')[0],
    domain,
    role:          sampleRoles[index % sampleRoles.length],
    location:      LOCATIONS[locationIdx],
    salary:        Math.round(product.price * 800), // convert to INR approximation
    platform:      PLATFORMS[platformIdx],
    status:        STATUSES[statusIndex],
    appliedDate:   format(subDays(new Date(), daysAgo), 'yyyy-MM-dd'),
    interviewDate: statusIndex >= 1 ? format(subDays(new Date(), daysAgo - 7), 'yyyy-MM-dd') : '',
    notes:         `Application for ${sampleRoles[index % sampleRoles.length]} position.`,
    bookmarked:    index % 5 === 0,
  }
}

const sampleRoles = [
  'Frontend Developer', 'React Engineer', 'Full Stack Developer',
  'UI Engineer', 'Software Engineer II', 'Senior Developer',
  'JavaScript Developer', 'Web Developer', 'Product Engineer',
  'React Native Developer', 'Next.js Developer', 'TypeScript Engineer',
]

/** Fetches 20 products and maps them to job applications */
export async function fetchSampleApplications() {
  const res  = await fetch('https://dummyjson.com/products?limit=20&skip=0')
  const data = await res.json()
  return data.products.map((p, i) => mapProductToJob(p, i))
}
