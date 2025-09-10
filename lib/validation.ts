import { type ValidationResult } from '@/lib/types'

/**
 * Validates a Bitcoin public key format
 */
export function validatePublicKey(key: string): ValidationResult {
  const errors: string[] = []

  if (!key || key.trim().length === 0) {
    errors.push('La clave pública es requerida')
    return { isValid: false, errors }
  }

  const trimmedKey = key.trim()

  // Check if it's a valid hex string
  if (!/^[0-9a-fA-F]+$/.test(trimmedKey)) {
    errors.push('La clave pública debe contener solo caracteres hexadecimales')
    return { isValid: false, errors }
  }

  // Check length (compressed: 66 chars, uncompressed: 130 chars)
  if (trimmedKey.length !== 66 && trimmedKey.length !== 130) {
    errors.push('La clave pública debe tener 66 caracteres (comprimida) o 130 caracteres (no comprimida)')
    return { isValid: false, errors }
  }

  // Check if it starts with valid prefixes
  if (trimmedKey.length === 66) {
    if (!['02', '03'].includes(trimmedKey.substring(0, 2))) {
      errors.push('Las claves públicas comprimidas deben empezar con 02 o 03')
      return { isValid: false, errors }
    }
  } else if (trimmedKey.length === 130) {
    if (trimmedKey.substring(0, 2) !== '04') {
      errors.push('Las claves públicas no comprimidas deben empezar con 04')
      return { isValid: false, errors }
    }
  }

  return { isValid: true, errors: [] }
}

/**
 * Validates multiple public keys
 */
export function validatePublicKeys(keys: string[]): ValidationResult {
  const errors: string[] = []

  if (keys.length === 0) {
    errors.push('Se requiere al menos una clave pública')
    return { isValid: false, errors }
  }

  // Check for duplicates
  const uniqueKeys = new Set(keys.map(k => k.trim().toLowerCase()))
  if (uniqueKeys.size !== keys.length) {
    errors.push('No se permiten claves públicas duplicadas')
  }

  // Validate each key
  keys.forEach((key, index) => {
    const result = validatePublicKey(key)
    if (!result.isValid) {
      errors.push(`Clave ${index + 1}: ${result.errors.join(', ')}`)
    }
  })

  return { isValid: errors.length === 0, errors }
}

/**
 * Validates a number field
 */
export function validateNumber(value: any, min?: number, max?: number): ValidationResult {
  const errors: string[] = []

  if (value === null || value === undefined || value === '') {
    errors.push('Este campo es requerido')
    return { isValid: false, errors }
  }

  const num = Number(value)
  if (isNaN(num)) {
    errors.push('Debe ser un número válido')
    return { isValid: false, errors }
  }

  if (min !== undefined && num < min) {
    errors.push(`El valor debe ser mayor o igual a ${min}`)
  }

  if (max !== undefined && num > max) {
    errors.push(`El valor debe ser menor o igual a ${max}`)
  }

  return { isValid: errors.length === 0, errors }
}

/**
 * Validates a text field
 */
export function validateText(value: string, required: boolean = true, minLength?: number, maxLength?: number): ValidationResult {
  const errors: string[] = []

  if (required && (!value || value.trim().length === 0)) {
    errors.push('Este campo es requerido')
    return { isValid: false, errors }
  }

  if (value && minLength !== undefined && value.length < minLength) {
    errors.push(`Debe tener al menos ${minLength} caracteres`)
  }

  if (value && maxLength !== undefined && value.length > maxLength) {
    errors.push(`Debe tener máximo ${maxLength} caracteres`)
  }

  return { isValid: errors.length === 0, errors }
}

/**
 * Validates a Bitcoin address format
 */
export function validateBitcoinAddress(address: string, network: 'mainnet' | 'testnet' = 'testnet'): ValidationResult {
  const errors: string[] = []

  if (!address || address.trim().length === 0) {
    errors.push('La dirección es requerida')
    return { isValid: false, errors }
  }

  const trimmedAddress = address.trim()

  // Basic format validation
  if (trimmedAddress.length < 26 || trimmedAddress.length > 62) {
    errors.push('La dirección tiene un formato inválido')
    return { isValid: false, errors }
  }

  // Check network-specific prefixes
  if (network === 'testnet') {
    if (!trimmedAddress.startsWith('tb1') && !trimmedAddress.startsWith('2') && !trimmedAddress.startsWith('m') && !trimmedAddress.startsWith('n')) {
      errors.push('La dirección debe ser válida para testnet (debe empezar con tb1, 2, m, o n)')
    }
  } else {
    if (!trimmedAddress.startsWith('bc1') && !trimmedAddress.startsWith('1') && !trimmedAddress.startsWith('3')) {
      errors.push('La dirección debe ser válida para mainnet (debe empezar con bc1, 1, o 3)')
    }
  }

  return { isValid: errors.length === 0, errors }
}

/**
 * Validates a Miniscript expression
 */
export function validateMiniscript(miniscript: string): ValidationResult {
  const errors: string[] = []

  if (!miniscript || miniscript.trim().length === 0) {
    errors.push('El script Miniscript es requerido')
    return { isValid: false, errors }
  }

  const trimmed = miniscript.trim()

  // Basic syntax validation
  const openParens = (trimmed.match(/\(/g) || []).length
  const closeParens = (trimmed.match(/\)/g) || []).length

  if (openParens !== closeParens) {
    errors.push('Los paréntesis no están balanceados')
  }

  // Check for valid Miniscript keywords
  const validKeywords = [
    'pk', 'pkh', 'pk_h', 'older', 'after', 'sha256', 'hash256', 'ripemd160', 'hash160',
    'and_v', 'and_b', 'and_n', 'or_b', 'or_c', 'or_d', 'or_i', 'andor', 'multi',
    'thresh', 'checklocktimeverify', 'checksequenceverify'
  ]

  const words = trimmed.split(/[(),\s]+/).filter(w => w.length > 0)
  const invalidWords = words.filter(word => 
    !validKeywords.includes(word) && 
    !/^[0-9a-fA-F]{64}$/.test(word) && // 32-byte hash
    !/^[0-9a-fA-F]{66}$/.test(word) && // compressed pubkey
    !/^[0-9a-fA-F]{130}$/.test(word) && // uncompressed pubkey
    !/^\d+$/.test(word) // number
  )

  if (invalidWords.length > 0) {
    errors.push(`Palabras inválidas encontradas: ${invalidWords.join(', ')}`)
  }

  return { isValid: errors.length === 0, errors }
}

/**
 * Validates form data for a specific template
 */
export function validateTemplateData(templateId: string, data: Record<string, any>): ValidationResult {
  const errors: string[] = []

  // Template-specific validation
  switch (templateId) {
    case 'simple':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.heirKey) errors.push('La clave del heredero es requerida')
      if (data.ownerKey && data.heirKey && data.ownerKey === data.heirKey) {
        errors.push('Las claves del propietario y heredero deben ser diferentes')
      }
      break

    case 'multisig':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.heirKeys) errors.push('Las claves de los herederos son requeridas')
      if (data.threshold && data.heirKeys) {
        const heirCount = data.heirKeys.split(',').length
        if (data.threshold > heirCount) {
          errors.push('El umbral no puede ser mayor al número de herederos')
        }
        if (data.threshold < 2) {
          errors.push('El umbral debe ser al menos 2')
        }
      }
      break

    case 'custodian':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.custodianKey) errors.push('La clave del custodio es requerida')
      if (!data.heirKey) errors.push('La clave del heredero es requerida')
      break

    case 'gradual':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.heirKey) errors.push('La clave del heredero es requerida')
      if (data.firstReleaseMonths && data.secondReleaseMonths) {
        if (data.firstReleaseMonths >= data.secondReleaseMonths) {
          errors.push('La primera liberación debe ser antes que la segunda')
        }
      }
      break

    case 'philanthropic':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.heirKey) errors.push('La clave del heredero es requerida')
      if (!data.charityKey) errors.push('La clave de la caridad es requerida')
      if (data.heirMonths && data.charityMonths) {
        if (data.heirMonths >= data.charityMonths) {
          errors.push('El tiempo para el heredero debe ser menor que para la caridad')
        }
      }
      break

    case 'proof-of-life':
      if (!data.ownerKey) errors.push('La clave del propietario es requerida')
      if (!data.heirKey) errors.push('La clave del heredero es requerida')
      if (data.months && data.proofIntervalMonths) {
        if (data.months >= data.proofIntervalMonths) {
          errors.push('El tiempo de espera inicial debe ser menor que el intervalo de prueba')
        }
      }
      break
  }

  return { isValid: errors.length === 0, errors }
}
