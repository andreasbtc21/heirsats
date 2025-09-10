'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { MiniscriptGenerator } from '@/lib/miniscript/miniscript'
import { generateMiniscript } from '@/lib/miniscript/generators'
import { BITCOIN_NETWORKS, type GeneratedScript, type InheritanceTemplate } from '@/lib/types'
import { ScriptPreview } from './script-preview'
import { PaymentModal } from './payment-modal'
import { DownloadButton } from './download-button'
import { CopyButton } from './copy-button'
import { FieldTooltip } from './field-tooltip'
import { AlertCircle, CheckCircle, Loader2, Info } from 'lucide-react'
import { getFieldExplanation } from '@/lib/field-explanations'

interface ScriptGeneratorProps {
  template: InheritanceTemplate
}

export function ScriptGenerator({ template }: ScriptGeneratorProps) {
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPayment, setShowPayment] = useState(false)
  const [isPaid, setIsPaid] = useState(false)

  // Create validation schema based on template fields
  const createValidationSchema = () => {
    const schemaFields: Record<string, any> = {}
    
    template.fields.forEach(field => {
      let fieldSchema: any = z.string()
      
      if (field.type === 'number') {
        fieldSchema = z.coerce.number()
      }
      
      if (field.required) {
        fieldSchema = fieldSchema.min(1, `${field.label} es requerido`)
      }
      
      if (field.validation) {
        if (field.validation.pattern) {
          fieldSchema = fieldSchema.regex(
            new RegExp(field.validation.pattern),
            field.validation.message || 'Formato inválido'
          )
        }
        if (field.validation.min !== undefined) {
          fieldSchema = fieldSchema.min(field.validation.min, field.validation.message)
        }
        if (field.validation.max !== undefined) {
          fieldSchema = fieldSchema.max(field.validation.max, field.validation.message)
        }
      }
      
      schemaFields[field.name] = fieldSchema
    })
    
    return z.object(schemaFields)
  }

  const schema = createValidationSchema()
  type FormData = z.infer<typeof schema>

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<FormData>({
    resolver: zodResolver(schema)
  })

  const watchedValues = watch()

  // Generate test keys for demonstration
  const generateTestKeys = () => {
    const generator = new MiniscriptGenerator()
    template.fields.forEach(field => {
      if (field.name.includes('Key') && !watchedValues[field.name]) {
        setValue(field.name, generator.generateTestPublicKey())
      }
    })
  }

  const onSubmit = async (data: FormData) => {
    if (!isPaid) {
      setShowPayment(true)
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      const generator = new MiniscriptGenerator(BITCOIN_NETWORKS.testnet)
      
      // Generate Miniscript
      const miniscript = generateMiniscript(template.miniscriptGenerator, data)
      
      // Generate P2WSH address
      const { address, redeemScript, witnessScript } = await generator.miniscriptToP2WSH(miniscript)
      
      const script: GeneratedScript = {
        miniscript,
        p2wshAddress: address,
        redeemScript,
        witnessScript,
        template,
        parameters: data,
        timestamp: Date.now()
      }
      
      setGeneratedScript(script)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error generando el script')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-3 py-4 sm:px-6 sm:py-6 space-y-4 sm:space-y-8">
      {/* Template Info */}
      <div className="card p-3 sm:p-6">
        <div className="flex items-start sm:items-center mb-3 sm:mb-4">
          <span className="text-2xl sm:text-3xl mr-2 sm:mr-3 flex-shrink-0">{template.icon}</span>
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
              {template.name}
            </h1>
            <p className="text-base text-gray-600 dark:text-gray-400 mt-1">
              {template.description}
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="card p-3 sm:p-6">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-4">
          Configuración de la Plantilla
        </h2>
        
        {/* Help Section */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-2.5 sm:p-4 mb-3 sm:mb-6">
          <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
            💡 ¿Necesitas ayuda?
          </h3>
          <p className="text-base text-blue-700 dark:text-blue-300 mb-2 leading-relaxed">
            Cada campo tiene un icono de información <span className="inline-flex items-center text-blue-600 dark:text-blue-400"><Info className="w-3 h-3 mx-1" /></span> que puedes consultar para entender qué información necesitas proporcionar.
          </p>
          <p className="text-base text-blue-700 dark:text-blue-300 leading-relaxed">
            <strong>Tip:</strong> Puedes usar el botón "Generar Claves de Prueba" para llenar automáticamente los campos con datos de ejemplo.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 sm:space-y-6">
          {template.fields.map((field) => (
            <div key={field.name}>
              <label className="block text-lg font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center">
                {field.label}
                {field.required && <span className="text-red-500 ml-1">*</span>}
                <FieldTooltip 
                  content={getFieldExplanation(field.name)}
                  className="ml-2"
                />
              </label>
              
              {field.type === 'textarea' ? (
                <textarea
                  {...register(field.name)}
                  className="input-field min-h-[100px] text-base"
                  placeholder={field.placeholder}
                  rows={3}
                />
              ) : field.type === 'select' ? (
                <select
                  {...register(field.name)}
                  className="input-field text-base"
                >
                  <option value="">Selecciona una opción</option>
                  {field.options?.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  {...register(field.name)}
                  type={field.type}
                  className="input-field text-base"
                  placeholder={
                    field.name.includes('Key') 
                      ? "Ejemplo: 02a1633cafcc01ebfb6d78e39f687a1f0995c62fc95f51ead10a02ee0be551b5dc"
                      : field.placeholder
                  }
                />
              )}
              
              {errors[field.name] && (
                <p className="mt-1 text-base text-red-600 dark:text-red-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  {String(errors[field.name]?.message || 'Error de validación')}
                </p>
              )}
            </div>
          ))}

          {/* Test Keys Button */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700 gap-3 sm:gap-0">
            <button
              type="button"
              onClick={generateTestKeys}
              className="btn-secondary text-base py-2"
            >
              Generar Claves de Prueba
            </button>
            
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-primary inline-flex items-center justify-center text-base py-2"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generando...
                </>
              ) : (
                <>
                  {isPaid ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Generar Script
                    </>
                  ) : (
                    'Continuar al Pago'
                  )}
                </>
              )}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-2 flex-shrink-0" />
              <p className="text-base text-red-800 dark:text-red-200">{error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Generated Script Preview */}
      {generatedScript && (
        <ScriptPreview script={generatedScript} />
      )}

      {/* Payment Modal */}
      {showPayment && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          onPaymentSuccess={() => {
            setIsPaid(true)
            setShowPayment(false)
          }}
          template={template}
        />
      )}
    </div>
  )
}
