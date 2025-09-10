import { Hero } from '@/components/hero'
import { InheritanceTemplates } from '@/components/inheritance-templates'
import { Features } from '@/components/features'
import { Security } from '@/components/security'

export default function HomePage() {
  return (
    <div className="space-y-20">
      <Hero />
      <InheritanceTemplates />
      <Features />
      <Security />
    </div>
  )
}
