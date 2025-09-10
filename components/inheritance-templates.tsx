import Link from 'next/link'
import { INHERITANCE_TEMPLATES } from '@/lib/templates/inheritance-templates'
import { ArrowRight } from 'lucide-react'

export function InheritanceTemplates() {
  return (
    <section className="py-12 sm:py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Plantillas de Herencia
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Elige entre 6 casos de uso diferentes para proteger tus fondos de Bitcoin. 
            Cada plantilla está diseñada para situaciones específicas de herencia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {INHERITANCE_TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="card p-6 hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
            >
              <div className="flex items-center mb-4">
                <span className="text-3xl mr-3">{template.icon}</span>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {template.name}
                </h3>
              </div>
              
              <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
                {template.description}
              </p>

              <div className="space-y-2 flex-grow">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Requisitos:
                </h4>
                <ul className="text-base text-gray-600 dark:text-gray-400 space-y-1">
                  {template.fields.map((field) => (
                    <li key={field.name} className="flex items-center">
                      <span className="w-2 h-2 bg-bitcoin-500 rounded-full mr-2"></span>
                      {field.label}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <Link
                  href={`/generate/${template.id}`}
                  className="btn-primary w-full inline-flex items-center justify-center text-base"
                >
                  Crear Plantilla
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/templates"
            className="btn-secondary inline-flex items-center px-6 py-3 text-base"
          >
            Ver Todas las Plantillas
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
