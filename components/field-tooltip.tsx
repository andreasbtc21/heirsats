'use client'

import { useState } from 'react'
import { Info } from 'lucide-react'

interface FieldTooltipProps {
  content: string
  className?: string
}

export function FieldTooltip({ content, className = '' }: FieldTooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        type="button"
        className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
        onClick={() => setIsVisible(!isVisible)}
      >
        <Info className="w-4 h-4" />
      </button>
      
      {isVisible && (
        <div className="absolute z-10 w-64 sm:w-80 p-3 sm:p-4 mt-2 text-sm text-white bg-gray-900 dark:bg-gray-700 rounded-lg shadow-lg right-0 sm:left-1/2 sm:right-auto sm:transform sm:-translate-x-1/2">
          <div className="absolute -top-1 right-4 sm:right-auto sm:left-1/2 transform sm:-translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></div>
          <p className="text-xs leading-relaxed">{content}</p>
        </div>
      )}
    </div>
  )
}
