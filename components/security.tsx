import { 
  Shield, 
  Eye, 
  Lock, 
  AlertTriangle,
  CheckCircle,
  XCircle
} from 'lucide-react'

export function Security() {
  const securityFeatures = [
    {
      icon: Shield,
      title: 'Sin Almacenamiento de Claves',
      description: 'Las claves privadas nunca se envían al servidor. Todo el procesamiento ocurre en tu dispositivo.',
      status: 'secure'
    },
    {
      icon: Eye,
      title: 'Transparencia Total',
      description: 'El código fuente está disponible y puedes verificar cada script generado.',
      status: 'secure'
    },
    {
      icon: Lock,
      title: 'Miniscript Verificado',
      description: 'Utilizamos la implementación estándar de Miniscript para máxima compatibilidad.',
      status: 'secure'
    },
    {
      icon: AlertTriangle,
      title: 'Solo Testnet',
      description: 'Por defecto, todos los scripts se generan para la testnet de Bitcoin.',
      status: 'warning'
    }
  ]

  const warnings = [
    'Siempre prueba tus scripts en testnet antes de usar fondos reales',
    'Guarda las claves privadas de forma segura y offline',
    'Informa a tus herederos sobre la existencia de estos fondos',
    'Considera usar hardware wallets para mayor seguridad'
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Seguridad y Privacidad
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            La seguridad es nuestra prioridad. HeirSats está diseñado para proteger 
            tus fondos y tu privacidad en todo momento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="card p-6 flex items-start space-x-4"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                feature.status === 'secure' 
                  ? 'bg-green-100 dark:bg-green-900' 
                  : 'bg-yellow-100 dark:bg-yellow-900'
              }`}>
                {feature.status === 'secure' ? (
                  <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-base text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Warnings */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mt-0.5" />
            <div>
              <h3 className="text-xl font-semibold text-yellow-800 dark:text-yellow-200 mb-3">
                Importante: Consideraciones de Seguridad
              </h3>
              <ul className="space-y-2">
                {warnings.map((warning, index) => (
                  <li key={index} className="flex items-start space-x-2 text-base text-yellow-700 dark:text-yellow-300">
                    <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center">
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-4xl mx-auto">
            <strong>Descargo de Responsabilidad:</strong> HeirSats es una herramienta educativa y de demostración. 
            Siempre verifica los scripts generados y prueba en testnet antes de usar fondos reales. 
            Los desarrolladores no se hacen responsables por pérdidas de fondos.
          </p>
        </div>
      </div>
    </section>
  )
}
