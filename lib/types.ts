export interface PublicKey {
  key: string
  label: string
}

export interface InheritanceTemplate {
  id: string
  name: string
  description: string
  icon: string
  fields: TemplateField[]
  miniscriptGenerator: string
  instructions: string[]
}

export interface TemplateField {
  name: string
  label: string
  type: 'text' | 'number' | 'select' | 'textarea'
  required: boolean
  placeholder?: string
  options?: { value: string; label: string }[]
  validation?: {
    pattern?: string
    min?: number
    max?: number
    message?: string
  }
}

export interface GeneratedScript {
  miniscript: string
  p2wshAddress: string
  redeemScript: string
  witnessScript: string
  template: InheritanceTemplate
  parameters: Record<string, any>
  timestamp: number
}

export interface PaymentRequest {
  id: string
  amount: number
  currency: string
  address: string
  qrCode: string
  status: 'pending' | 'paid' | 'expired'
  expiresAt: number
}

export interface BitcoinNetwork {
  name: 'mainnet' | 'testnet' | 'regtest'
  bech32: string
  pubKeyHash: number
  scriptHash: number
  wif: number
}

export const BITCOIN_NETWORKS: Record<string, BitcoinNetwork> = {
  mainnet: {
    name: 'mainnet',
    bech32: 'bc',
    pubKeyHash: 0x00,
    scriptHash: 0x05,
    wif: 0x80,
  },
  testnet: {
    name: 'testnet',
    bech32: 'tb',
    pubKeyHash: 0x6f,
    scriptHash: 0xc4,
    wif: 0xef,
  },
  regtest: {
    name: 'regtest',
    bech32: 'bcrt',
    pubKeyHash: 0x6f,
    scriptHash: 0xc4,
    wif: 0xef,
  },
}

export interface ValidationResult {
  isValid: boolean
  errors: string[]
}

export interface PDFContent {
  title: string
  template: InheritanceTemplate
  script: GeneratedScript
  instructions: string[]
  testnetInstructions: string[]
}
