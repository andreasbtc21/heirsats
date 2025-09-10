import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-bitcoin-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">₿</span>
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                HeirSats
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md">
              Genera scripts Miniscript seguros para herencias de Bitcoin. 
              Protege tus fondos con plantillas de herencia criptográficamente seguras.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com"
                className="text-gray-400 hover:text-bitcoin-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://twitter.com"
                className="text-gray-400 hover:text-bitcoin-500 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Producto
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/templates"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Plantillas
                </Link>
              </li>
              <li>
                <Link
                  href="/testnet"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Pruebas Testnet
                </Link>
              </li>
              <li>
                <Link
                  href="/security"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Seguridad
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Soporte
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Acerca de
                </Link>
              </li>
              <li>
                <Link
                  href="/docs"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Documentación
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-600 dark:text-gray-400 hover:text-bitcoin-500 transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              © 2024 HeirSats. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-gray-500 dark:text-gray-400 hover:text-bitcoin-500 transition-colors text-sm"
              >
                Privacidad
              </Link>
              <Link
                href="/terms"
                className="text-gray-500 dark:text-gray-400 hover:text-bitcoin-500 transition-colors text-sm"
              >
                Términos
              </Link>
              <Link
                href="/disclaimer"
                className="text-gray-500 dark:text-gray-400 hover:text-bitcoin-500 transition-colors text-sm"
              >
                Descargo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
