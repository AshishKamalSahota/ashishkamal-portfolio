import { BRAND } from '@/data/site'

// The footer credit. The photographs were supplied with the build, not licensed
// by the owner, so this line names the work rather than the photographers.
export function PhotoCredits({ className }: { className?: string }) {
  return <p className={className}>Videos edited by {BRAND.name}</p>
}
