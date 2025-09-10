import { notFound } from 'next/navigation'
import { INHERITANCE_TEMPLATES } from '@/lib/templates/inheritance-templates'
import { ScriptGenerator } from '@/components/script-generator'

interface GeneratePageProps {
  params: Promise<{
    templateId: string
  }>
}

export async function generateMetadata({ params }: GeneratePageProps) {
  const { templateId } = await params
  const template = INHERITANCE_TEMPLATES.find(t => t.id === templateId)
  
  if (!template) {
    return {
      title: 'Plantilla no encontrada - HeirSats'
    }
  }

  return {
    title: `${template.name} - HeirSats`,
    description: template.description
  }
}

export default async function GeneratePage({ params }: GeneratePageProps) {
  const { templateId } = await params
  const template = INHERITANCE_TEMPLATES.find(t => t.id === templateId)

  if (!template) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ScriptGenerator template={template} />
      </div>
    </div>
  )
}
