import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-bitcoin-500">404</h1>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Página no encontrada
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            La página que buscas no existe o ha sido movida.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="btn-primary inline-flex items-center px-6 py-3"
          >
            <Home className="w-5 h-5 mr-2" />
            Ir al Inicio
          </Link>
          
          <div>
            <a
              href="javascript:history.back()"
              className="btn-secondary inline-flex items-center px-6 py-3"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver Atrás
            </a>
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Enlaces Útiles
          </h3>
          <div className="space-y-2">
            <Link
              href="/templates"
              className="block text-bitcoin-500 hover:text-bitcoin-600 dark:hover:text-bitcoin-400 transition-colors"
            >
              Ver Plantillas de Herencia
            </Link>
            <Link
              href="/testnet"
              className="block text-bitcoin-500 hover:text-bitcoin-600 dark:hover:text-bitcoin-400 transition-colors"
            >
              Guía de Pruebas en Testnet
            </Link>
            <Link
              href="/about"
              className="block text-bitcoin-500 hover:text-bitcoin-600 dark:hover:text-bitcoin-400 transition-colors"
            >
              Acerca de HeirSats
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
