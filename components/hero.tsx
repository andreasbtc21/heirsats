import Link from 'next/link'
import { ArrowRight, Shield, Zap, Lock } from 'lucide-react'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-bitcoin-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Protege tu{' '}
            <span className="text-bitcoin-500">Bitcoin</span>{' '}
            para el futuro
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Genera scripts Miniscript seguros para herencias de Bitcoin. 
            Crea direcciones P2WSH con plantillas de herencia criptográficamente seguras.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="/templates"
              className="btn-primary inline-flex items-center px-8 py-3 text-base"
            >
              Crear Plantilla
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              href="/testnet"
              className="btn-secondary inline-flex items-center px-8 py-3 text-base"
            >
              Probar en Testnet
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Seguro
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400">
                Las claves privadas nunca salen de tu dispositivo. 
                Todo el procesamiento es client-side.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Rápido
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400">
                Genera scripts Miniscript y direcciones P2WSH 
                en segundos con nuestras plantillas.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-bitcoin-600 dark:text-bitcoin-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Confiable
              </h3>
              <p className="text-base text-gray-600 dark:text-gray-400">
                Basado en Miniscript, la tecnología más avanzada 
                para scripts de Bitcoin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
