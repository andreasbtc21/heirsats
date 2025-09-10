import Link from 'next/link'
import { INHERITANCE_TEMPLATES } from '@/lib/templates/inheritance-templates'
import { ArrowRight, Clock, Users, Shield, Calendar, Heart, Activity } from 'lucide-react'

const templateIcons = {
  simple: Clock,
  multisig: Users,
  custodian: Shield,
  gradual: Calendar,
  philanthropic: Heart,
  'proof-of-life': Activity
}

export const metadata = {
  title: 'Plantillas de Herencia - HeirSats',
  description: 'Explora todas las plantillas de herencia de Bitcoin disponibles. Desde herencias simples hasta esquemas complejos con múltiples herederos.'
}

export default function TemplatesPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Plantillas de Herencia
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Elige la plantilla que mejor se adapte a tu situación. Cada una está diseñada 
            para casos específicos de herencia de Bitcoin usando Miniscript.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {INHERITANCE_TEMPLATES.map((template) => {
            const IconComponent = templateIcons[template.id as keyof typeof templateIcons]
            
            return (
              <div
                key={template.id}
                className="card p-6 sm:p-8 hover:shadow-lg transition-shadow duration-200 flex flex-col h-full"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mr-4">
                    {IconComponent && <IconComponent className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {template.name}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {template.id}
                    </p>
                  </div>
                </div>

                <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
                  {template.description}
                </p>

                <div className="space-y-3 flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Requisitos:
                  </h3>
                  <ul className="space-y-2">
                    {template.fields.map((field) => (
                      <li key={field.name} className="flex items-center text-base text-gray-600 dark:text-gray-400">
                        <span className="w-2 h-2 bg-bitcoin-500 rounded-full mr-2"></span>
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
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
            )
          })}
        </div>

        {/* Comparison Table */}
        <div className="card p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Comparación de Plantillas
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                    Plantilla
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                    Caso de Uso
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                    Complejidad
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white">
                    Herederos
                  </th>
                </tr>
              </thead>
              <tbody>
                {INHERITANCE_TEMPLATES.map((template) => (
                  <tr key={template.id} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">{template.icon}</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {template.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {template.description}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        template.id === 'simple' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : template.id === 'multisig' || template.id === 'custodian'
                          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                          : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {template.id === 'simple' ? 'Baja' : 
                         template.id === 'multisig' || template.id === 'custodian' ? 'Media' : 'Alta'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {template.id === 'multisig' ? 'Múltiples' : 
                       template.id === 'philanthropic' ? '1 + Caridad' : '1'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Getting Started */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            ¿No estás seguro cuál elegir?
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Si es tu primera vez creando una plantilla de herencia, te recomendamos 
            empezar con la <strong>Herencia Simple</strong>. Es la más fácil de entender y configurar.
          </p>
          <Link
            href="/generate/simple"
            className="btn-primary inline-flex items-center px-8 py-3 text-lg"
          >
            Empezar con Herencia Simple
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
