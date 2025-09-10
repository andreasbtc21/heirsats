import CryptoJS from 'crypto-js'

/**
 * Security utilities for client-side encryption and validation
 */

/**
 * Encrypts sensitive data using AES encryption
 */
export function encryptData(data: string, password: string): string {
  try {
    const encrypted = CryptoJS.AES.encrypt(data, password).toString()
    return encrypted
  } catch (error) {
    throw new Error('Error encrypting data')
  }
}

/**
 * Decrypts sensitive data using AES decryption
 */
export function decryptData(encryptedData: string, password: string): string {
  try {
    const decrypted = CryptoJS.AES.decrypt(encryptedData, password)
    return decrypted.toString(CryptoJS.enc.Utf8)
  } catch (error) {
    throw new Error('Error decrypting data')
  }
}

/**
 * Generates a secure random password
 */
export function generateSecurePassword(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  let password = ''
  
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  
  return password
}

/**
 * Generates a secure random key for encryption
 */
export function generateEncryptionKey(): string {
  return CryptoJS.lib.WordArray.random(32).toString()
}

/**
 * Hashes data using SHA-256
 */
export function hashData(data: string): string {
  return CryptoJS.SHA256(data).toString()
}

/**
 * Validates that we're running in a secure context
 */
export function validateSecureContext(): boolean {
  // Check if we're running over HTTPS (except localhost for development)
  if (typeof window !== 'undefined') {
    const isLocalhost = window.location.hostname === 'localhost' || 
                       window.location.hostname === '127.0.0.1' ||
                       window.location.hostname === '0.0.0.0'
    
    const isSecure = window.location.protocol === 'https:' || isLocalhost
    
    if (!isSecure) {
      console.warn('HeirSats should be used over HTTPS in production')
      return false
    }
  }
  
  return true
}

/**
 * Sanitizes user input to prevent XSS attacks
 */
export function sanitizeInput(input: string): string {
  if (typeof input !== 'string') {
    return ''
  }
  
  // Remove potentially dangerous characters
  return input
    .replace(/[<>]/g, '') // Remove < and >
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, '') // Remove event handlers
    .trim()
}

/**
 * Validates that private keys are not being sent to server
 */
export function validateNoPrivateKeys(data: any): boolean {
  const dataString = JSON.stringify(data).toLowerCase()
  
  // Check for common private key patterns
  const privateKeyPatterns = [
    'privatekey',
    'private_key',
    'privkey',
    'priv_key',
    'wif',
    'seed',
    'mnemonic',
    'passphrase'
  ]
  
  for (const pattern of privateKeyPatterns) {
    if (dataString.includes(pattern)) {
      console.error('Private key detected in data - this should not be sent to server')
      return false
    }
  }
  
  return true
}

/**
 * Creates a secure session token
 */
export function createSessionToken(): string {
  const timestamp = Date.now().toString()
  const random = Math.random().toString(36).substring(2)
  return hashData(timestamp + random).substring(0, 32)
}

/**
 * Validates session token format
 */
export function validateSessionToken(token: string): boolean {
  return typeof token === 'string' && token.length === 32 && /^[a-f0-9]+$/.test(token)
}

/**
 * Secure storage utilities using browser's localStorage with encryption
 */
export class SecureStorage {
  private encryptionKey: string

  constructor(encryptionKey?: string) {
    this.encryptionKey = encryptionKey || this.generateKey()
  }

  private generateKey(): string {
    // Generate a key based on browser fingerprint
    const fingerprint = navigator.userAgent + navigator.language + screen.width + screen.height
    return hashData(fingerprint).substring(0, 32)
  }

  setItem(key: string, value: any): void {
    try {
      const encryptedValue = encryptData(JSON.stringify(value), this.encryptionKey)
      localStorage.setItem(`heirsats_${key}`, encryptedValue)
    } catch (error) {
      console.error('Error storing secure data:', error)
    }
  }

  getItem(key: string): any {
    try {
      const encryptedValue = localStorage.getItem(`heirsats_${key}`)
      if (!encryptedValue) return null
      
      const decryptedValue = decryptData(encryptedValue, this.encryptionKey)
      return JSON.parse(decryptedValue)
    } catch (error) {
      console.error('Error retrieving secure data:', error)
      return null
    }
  }

  removeItem(key: string): void {
    localStorage.removeItem(`heirsats_${key}`)
  }

  clear(): void {
    const keys = Object.keys(localStorage).filter(key => key.startsWith('heirsats_'))
    keys.forEach(key => localStorage.removeItem(key))
  }
}

/**
 * Security warnings and recommendations
 */
export const SECURITY_WARNINGS = {
  PRIVATE_KEYS: 'Nunca compartas tus claves privadas. HeirSats nunca las solicita ni las almacena.',
  TESTNET: 'Siempre prueba tus scripts en testnet antes de usar fondos reales.',
  BACKUP: 'Haz copias de seguridad seguras de tus claves privadas y scripts.',
  VERIFICATION: 'Verifica siempre las direcciones y scripts generados.',
  UPDATES: 'Mantén tu software actualizado para la máxima seguridad.'
}

/**
 * Security checklist for users
 */
export const SECURITY_CHECKLIST = [
  'He probado mi script en testnet',
  'He verificado que las claves públicas son correctas',
  'He hecho copias de seguridad de mis claves privadas',
  'He informado a mis herederos sobre la existencia de estos fondos',
  'He documentado el proceso de reclamación',
  'He considerado usar hardware wallets para mayor seguridad'
]
