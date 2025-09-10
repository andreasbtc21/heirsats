'use client'

import { useState } from 'react'
import { Download, FileText, Loader2 } from 'lucide-react'
import { type GeneratedScript } from '@/lib/types'
import { generatePDF } from '@/lib/pdf-generator'

interface DownloadButtonProps {
  script: GeneratedScript
  className?: string
}

export function DownloadButton({ script, className = '' }: DownloadButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  const handleDownload = async () => {
    setIsGenerating(true)
    
    try {
      await generatePDF(script)
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Error generando el PDF. Por favor, inténtalo de nuevo.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      className={`btn-primary inline-flex items-center ${className}`}
    >
      {isGenerating ? (
        <>
          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          Generando PDF...
        </>
      ) : (
        <>
          <Download className="w-4 h-4 mr-2" />
          Descargar PDF
        </>
      )}
    </button>
  )
}
