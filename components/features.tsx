import { 
  Shield, 
  Zap, 
  Lock, 
  Download, 
  Smartphone, 
  Globe,
  FileText,
  QrCode
} from 'lucide-react'

export function Features() {
  const features = [
    {
      icon: Shield,
      title: 'Seguridad Máxima',
      description: 'Las claves privadas nunca salen de tu dispositivo. Todo el procesamiento de scripts ocurre en el navegador.'
    },
    {
      icon: Zap,
      title: 'Generación Rápida',
      description: 'Crea scripts Miniscript y direcciones P2WSH en segundos con nuestras plantillas predefinidas.'
    },
    {
      icon: Lock,
      title: 'Miniscript Avanzado',
      description: 'Utiliza la tecnología Miniscript más avanzada para scripts de Bitcoin seguros y eficientes.'
    },
    {
      icon: Download,
      title: 'PDF Descargable',
      description: 'Descarga un PDF completo con el script, direcciones e instrucciones paso a paso.'
    },
    {
      icon: Smartphone,
      title: 'Responsive',
      description: 'Funciona perfectamente en dispositivos móviles, tablets y escritorio.'
    },
    {
      icon: Globe,
      title: 'Testnet Ready',
      description: 'Prueba tus scripts en la testnet de Bitcoin antes de usar fondos reales.'
    },
    {
      icon: FileText,
      title: 'Documentación Completa',
      description: 'Incluye instrucciones detalladas para que los herederos puedan reclamar los fondos.'
    },
    {
      icon: QrCode,
      title: 'Pagos en Bitcoin',
      description: 'Acepta pagos en Bitcoin usando BTCPay Server para un flujo completamente descentralizado.'
    }
  ]

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Características Principales
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            HeirSats combina la seguridad de Miniscript con una interfaz fácil de usar 
            para crear plantillas de herencia de Bitcoin profesionales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-white dark:bg-gray-900 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
