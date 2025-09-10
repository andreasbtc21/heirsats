import Link from 'next/link'
import { 
  Download, 
  ExternalLink, 
  AlertTriangle, 
  CheckCircle, 
  Code,
  Wallet,
  Clock,
  Shield
} from 'lucide-react'

export const metadata = {
  title: 'Pruebas en Testnet - HeirSats',
  description: 'Aprende cómo probar tus scripts de herencia de Bitcoin en la testnet antes de usar fondos reales.'
}

export default function TestnetPage() {
  const steps = [
    {
      icon: Download,
      title: 'Descarga una Wallet',
      description: 'Descarga Sparrow Wallet o Electrum para conectarte a la testnet de Bitcoin.',
      details: [
        'Sparrow Wallet: https://sparrowwallet.com/',
        'Electrum: https://electrum.org/',
        'Ambas soportan la red testnet de Bitcoin'
      ]
    },
    {
      icon: Wallet,
      title: 'Configura Testnet',
      description: 'Configura tu wallet para usar la red testnet en lugar de mainnet.',
      details: [
        'En Sparrow: File → Preferences → Server → Testnet',
        'En Electrum: Network → Testnet',
        'Verifica que estés conectado a testnet'
      ]
    },
    {
      icon: Code,
      title: 'Obtén Bitcoin de Prueba',
      description: 'Consigue tBTC (Bitcoin de prueba) desde un faucet de testnet.',
      details: [
        'Faucet recomendado: https://testnet-faucet.mempool.co/',
        'Ingresa tu dirección de testnet',
        'Recibirás tBTC gratuitos para pruebas'
      ]
    },
    {
      icon: Clock,
      title: 'Prueba tu Script',
      description: 'Envía tBTC a tu dirección P2WSH y prueba el proceso de reclamación.',
      details: [
        'Envía una pequeña cantidad a tu dirección P2WSH',
        'Espera el tiempo de bloqueo si aplica',
        'Prueba reclamar usando las claves privadas'
      ]
    }
  ]

  const wallets = [
    {
      name: 'Sparrow Wallet',
      description: 'Wallet avanzada con soporte completo para Miniscript',
      features: ['Soporte nativo para Miniscript', 'Interfaz avanzada', 'Múltiples tipos de wallet'],
      link: 'https://sparrowwallet.com/',
      recommended: true
    },
    {
      name: 'Electrum',
      description: 'Wallet popular con soporte para scripts personalizados',
      features: ['Scripts personalizados', 'Multisig', 'Hardware wallet support'],
      link: 'https://electrum.org/',
      recommended: false
    }
  ]

  const faucets = [
    {
      name: 'Mempool Testnet Faucet',
      url: 'https://testnet-faucet.mempool.co/',
      description: 'Faucet confiable con límite de 0.01 tBTC por día'
    },
    {
      name: 'Bitcoin Testnet Faucet',
      url: 'https://testnet.help/en/btcfaucet/testnet',
      description: 'Faucet alternativo con límite de 0.001 tBTC por hora'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Pruebas en Testnet
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Aprende cómo probar tus scripts de herencia de Bitcoin en la testnet 
            antes de usar fondos reales. Es crucial para verificar que todo funciona correctamente.
          </p>
        </div>

        {/* Warning */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mb-12">
          <div className="flex items-start">
            <AlertTriangle className="w-6 h-6 text-yellow-600 dark:text-yellow-400 mr-3 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                ⚠️ Importante: Siempre Prueba en Testnet Primero
              </h3>
              <p className="text-yellow-700 dark:text-yellow-300">
                Nunca uses fondos reales sin probar primero en testnet. Los scripts de herencia 
                son complejos y es fácil cometer errores. La testnet te permite experimentar 
                sin riesgo de perder dinero real.
              </p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Guía Paso a Paso
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center flex-shrink-0">
                    <step.icon className="w-6 h-6 text-bitcoin-600 dark:text-bitcoin-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="w-6 h-6 bg-bitcoin-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                        {index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-3">
                      {step.description}
                    </p>
                    <ul className="space-y-1">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-sm text-gray-500 dark:text-gray-400 flex items-start">
                          <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wallets */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Wallets Recomendadas
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {wallets.map((wallet, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {wallet.name}
                  </h3>
                  {wallet.recommended && (
                    <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full text-xs font-medium">
                      Recomendado
                    </span>
                  )}
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {wallet.description}
                </p>
                
                <ul className="space-y-2 mb-4">
                  {wallet.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a
                  href={wallet.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center"
                >
                  Descargar
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Faucets */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Faucets de Testnet
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faucets.map((faucet, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {faucet.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {faucet.description}
                </p>
                <a
                  href={faucet.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center"
                >
                  Visitar Faucet
                  <ExternalLink className="ml-2 w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Mejores Prácticas
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Shield className="w-5 h-5 text-green-500 mr-2" />
                Seguridad
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Usa claves privadas de prueba, nunca las reales</li>
                <li>• Verifica que estés en testnet antes de enviar fondos</li>
                <li>• Prueba múltiples escenarios (tiempo de espera, múltiples herederos)</li>
                <li>• Documenta el proceso para tus herederos</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <Clock className="w-5 h-5 text-blue-500 mr-2" />
                Pruebas
              </h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                <li>• Prueba con diferentes cantidades de tBTC</li>
                <li>• Verifica que los tiempos de bloqueo funcionen</li>
                <li>• Prueba el proceso de reclamación completo</li>
                <li>• Simula diferentes escenarios de herencia</li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            ¿Listo para crear tu primera plantilla?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Ahora que sabes cómo probar en testnet, puedes crear tu primera plantilla 
            de herencia con confianza.
          </p>
          <Link
            href="/templates"
            className="btn-primary inline-flex items-center px-8 py-3 text-lg"
          >
            Ver Plantillas Disponibles
            <ExternalLink className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
