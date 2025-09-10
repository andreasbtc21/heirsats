'use client'

import { useState, useEffect } from 'react'
import { X, Clock, CheckCircle, AlertCircle, Copy, ExternalLink } from 'lucide-react'
import { type InheritanceTemplate } from '@/lib/types'
import { QrCode } from './qr-code'
import { CopyButton } from './copy-button'

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentSuccess: () => void
  template: InheritanceTemplate
}

interface PaymentRequest {
  id: string
  amount: number
  currency: string
  address: string
  qrCode: string
  status: 'pending' | 'paid' | 'expired'
  expiresAt: number
}

export function PaymentModal({ isOpen, onClose, onPaymentSuccess, template }: PaymentModalProps) {
  const [paymentRequest, setPaymentRequest] = useState<PaymentRequest | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [timeLeft, setTimeLeft] = useState<number>(0)
  const [isDevelopmentMode, setIsDevelopmentMode] = useState(false)

  const PAYMENT_AMOUNT = 0.0001 // 0.0001 BTC per template
  const isDevelopment = process.env.NODE_ENV === 'development'

  useEffect(() => {
    if (isOpen && !paymentRequest) {
      createPaymentRequest()
    }
  }, [isOpen])

  useEffect(() => {
    if (paymentRequest && paymentRequest.status === 'pending') {
      const interval = setInterval(() => {
        setTimeLeft(Math.max(0, paymentRequest.expiresAt - Date.now()))
        checkPaymentStatus()
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [paymentRequest])

  // Development mode keyboard shortcut
  useEffect(() => {
    if (!isDevelopment) return

    const handleKeyPress = (event: KeyboardEvent) => {
      // F12 key to simulate payment
      if (event.key === 'F12') {
        event.preventDefault()
        if (paymentRequest && paymentRequest.status === 'pending') {
          simulatePayment()
        }
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleKeyPress)
      return () => document.removeEventListener('keydown', handleKeyPress)
    }
  }, [isOpen, paymentRequest, isDevelopment])

  const createPaymentRequest = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: PAYMENT_AMOUNT,
          currency: 'BTC',
          templateId: template.id,
          templateName: template.name
        }),
      })

      if (!response.ok) {
        throw new Error('Error creando la solicitud de pago')
      }

      const data = await response.json()
      setPaymentRequest(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido')
    } finally {
      setIsLoading(false)
    }
  }

  const checkPaymentStatus = async () => {
    if (!paymentRequest) return

    try {
      const response = await fetch(`/api/payment/status/${paymentRequest.id}`)
      if (response.ok) {
        const data = await response.json()
        if (data.status === 'paid') {
          setPaymentRequest(prev => prev ? { ...prev, status: 'paid' } : null)
          onPaymentSuccess()
        }
      }
    } catch (err) {
      console.error('Error checking payment status:', err)
    }
  }

  const simulatePayment = () => {
    if (paymentRequest) {
      setPaymentRequest(prev => prev ? { ...prev, status: 'paid' } : null)
      onPaymentSuccess()
    }
  }

  const formatTime = (milliseconds: number) => {
    const minutes = Math.floor(milliseconds / 60000)
    const seconds = Math.floor((milliseconds % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Pago Requerido
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Development Mode Banner */}
          {isDevelopment && (
            <div className="bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-lg p-3 mb-4">
              <div className="flex items-center">
                <span className="text-green-600 dark:text-green-400 mr-2">🛠️</span>
                <p className="text-sm font-medium text-green-800 dark:text-green-200">
                  Modo Desarrollo Activo - Puedes simular pagos para probar
                </p>
              </div>
            </div>
          )}

          {/* Template Info */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
            <div className="flex items-center mb-2">
              <span className="text-2xl mr-2">{template.icon}</span>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {template.name}
              </h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {template.description}
            </p>
          </div>

          {/* Payment Content */}
          {isLoading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-bitcoin-500 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                Creando solicitud de pago...
              </p>
            </div>
          ) : error ? (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" />
                <p className="text-red-800 dark:text-red-200">{error}</p>
              </div>
              <button
                onClick={createPaymentRequest}
                className="mt-3 btn-primary text-sm"
              >
                Reintentar
              </button>
            </div>
          ) : paymentRequest ? (
            <div className="space-y-6">
              {/* Payment Status */}
              <div className="text-center">
                {paymentRequest.status === 'paid' ? (
                  <div className="flex items-center justify-center text-green-600 dark:text-green-400">
                    <CheckCircle className="w-6 h-6 mr-2" />
                    <span className="font-semibold">Pago Confirmado</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center text-yellow-600 dark:text-yellow-400">
                    <Clock className="w-6 h-6 mr-2" />
                    <span className="font-semibold">Esperando Pago</span>
                  </div>
                )}
              </div>

              {/* Payment Amount */}
              <div className="text-center">
                <div className="text-3xl font-bold text-bitcoin-500">
                  {PAYMENT_AMOUNT} BTC
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ≈ ${(PAYMENT_AMOUNT * 50000).toFixed(2)} USD
                </p>
              </div>

              {/* QR Code */}
              <div className="flex justify-center">
                <QrCode
                  value={paymentRequest.address}
                  size={200}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                />
              </div>

              {/* Payment Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Dirección de Pago
                </label>
                <div className="code-block">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Envía exactamente {PAYMENT_AMOUNT} BTC
                    </span>
                    <CopyButton text={paymentRequest.address} />
                  </div>
                  <pre className="text-sm text-gray-900 dark:text-gray-100 break-all">
                    {paymentRequest.address}
                  </pre>
                </div>
              </div>

              {/* Timer */}
              {paymentRequest.status === 'pending' && timeLeft > 0 && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <div className="flex items-center">
                    <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                    <div>
                      <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-200">
                        Tiempo restante: {formatTime(timeLeft)}
                      </p>
                      <p className="text-xs text-yellow-700 dark:text-yellow-300">
                        La solicitud expirará automáticamente
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Instructions */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">
                  Instrucciones de Pago
                </h4>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                  <li>• Envía exactamente {PAYMENT_AMOUNT} BTC a la dirección mostrada</li>
                  <li>• El pago se confirmará automáticamente</li>
                  <li>• Una vez confirmado, podrás generar tu script</li>
                  <li>• Los pagos se procesan en la red Bitcoin</li>
                </ul>
              </div>

              {/* Development Mode */}
              {isDevelopment && (
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <h4 className="text-sm font-semibold text-green-800 dark:text-green-200 mb-2">
                    🛠️ Modo Desarrollo
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mb-3">
                    Estás en modo desarrollo. Puedes simular el pago para probar la funcionalidad completa.
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={simulatePayment}
                      className="btn-primary text-sm w-full"
                    >
                      Simular Pago (Desarrollo)
                    </button>
                    <p className="text-xs text-green-600 dark:text-green-400 text-center">
                      💡 Atajo: Presiona <kbd className="px-1 py-0.5 bg-green-200 dark:bg-green-800 rounded text-xs">F12</kbd> para simular pago
                    </p>
                  </div>
                </div>
              )}

              {/* Testnet Notice */}
              <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
                <div className="flex items-start">
                  <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 mr-2 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-orange-800 dark:text-orange-200 mb-1">
                      Modo Testnet
                    </h4>
                    <p className="text-sm text-orange-700 dark:text-orange-300">
                      Esta es una demostración. En producción, los pagos serían en Bitcoin real.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
