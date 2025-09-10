'use client'

import { useState } from 'react'
import { type GeneratedScript } from '@/lib/types'
import { CopyButton } from './copy-button'
import { DownloadButton } from './download-button'
import { QrCode } from './qr-code'
import { 
  Eye, 
  EyeOff, 
  ExternalLink, 
  FileText, 
  Download,
  Copy,
  QrCode as QrCodeIcon
} from 'lucide-react'

interface ScriptPreviewProps {
  script: GeneratedScript
}

export function ScriptPreview({ script }: ScriptPreviewProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [activeTab, setActiveTab] = useState<'script' | 'address' | 'instructions'>('script')

  const tabs = [
    { id: 'script', label: 'Script Miniscript', icon: FileText },
    { id: 'address', label: 'Dirección P2WSH', icon: QrCodeIcon },
    { id: 'instructions', label: 'Instrucciones', icon: ExternalLink }
  ]

  return (
    <div className="card p-3 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white">
          Script Generado
        </h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="btn-secondary inline-flex items-center text-base py-2"
          >
            {showDetails ? (
              <>
                <EyeOff className="w-4 h-4 mr-2" />
                Ocultar Detalles
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 mr-2" />
                Ver Detalles
              </>
            )}
          </button>
          <DownloadButton script={script} />
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-4 sm:mb-6">
        <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-2 px-1 border-b-2 font-medium text-base inline-flex items-center whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-bitcoin-500 text-bitcoin-600 dark:text-bitcoin-400'
                  : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <tab.icon className="w-4 h-4 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-4 sm:space-y-6">
        {activeTab === 'script' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Script Miniscript
              </label>
              <div className="code-block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Script generado el {new Date(script.timestamp).toLocaleString()}
                  </span>
                  <CopyButton text={script.miniscript} />
                </div>
                <pre className="text-sm text-gray-900 dark:text-gray-100 whitespace-pre-wrap break-all">
                  {script.miniscript}
                </pre>
              </div>
            </div>

            {showDetails && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Redeem Script (Hex)
                  </label>
                  <div className="code-block">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Script compilado
                      </span>
                      <CopyButton text={script.redeemScript} />
                    </div>
                    <pre className="text-sm text-gray-900 dark:text-gray-100 break-all">
                      {script.redeemScript}
                    </pre>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Witness Script
                  </label>
                  <div className="code-block">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        Script original
                      </span>
                      <CopyButton text={script.witnessScript} />
                    </div>
                    <pre className="text-sm text-gray-900 dark:text-gray-100 break-all">
                      {script.witnessScript}
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'address' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Dirección P2WSH
              </label>
              <div className="code-block">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Dirección para recibir fondos
                  </span>
                  <CopyButton text={script.p2wshAddress} />
                </div>
                <pre className="text-sm text-gray-900 dark:text-gray-100 break-all">
                  {script.p2wshAddress}
                </pre>
              </div>
            </div>

            <div className="flex justify-center">
              <QrCode 
                value={script.p2wshAddress}
                size={200}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
              />
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start">
                <ExternalLink className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-1">
                    Cómo usar esta dirección
                  </h4>
                  <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                    <li>• Envía Bitcoin a esta dirección P2WSH</li>
                    <li>• Los fondos estarán protegidos por el script Miniscript</li>
                    <li>• Solo se pueden gastar según las condiciones del script</li>
                    <li>• Prueba primero en testnet antes de usar fondos reales</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'instructions' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Instrucciones para Herederos
              </h3>
              <div className="space-y-4">
                {script.template.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-bitcoin-100 dark:bg-bitcoin-900 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-bitcoin-600 dark:text-bitcoin-400">
                        {index + 1}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                ⚠️ Información Importante
              </h4>
              <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                <li>• Guarda este documento en un lugar seguro</li>
                <li>• Informa a tus herederos sobre la existencia de estos fondos</li>
                <li>• Asegúrate de que tengan acceso a las claves privadas necesarias</li>
                <li>• Prueba el proceso de reclamación en testnet primero</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
