import { NextRequest, NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

// Mock BTCPay Server integration
// In production, you would integrate with actual BTCPay Server API

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { amount, currency, templateId, templateName } = body

    // Validate required fields
    if (!amount || !currency || !templateId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate a mock payment request
    // In production, this would call BTCPay Server API
    const paymentId = uuidv4()
    const expiresAt = Date.now() + (15 * 60 * 1000) // 15 minutes

    // Mock Bitcoin address (in production, this comes from BTCPay Server)
    const mockAddress = generateMockBitcoinAddress()

    const paymentRequest = {
      id: paymentId,
      amount,
      currency,
      address: mockAddress,
      qrCode: `bitcoin:${mockAddress}?amount=${amount}`,
      status: 'pending' as const,
      expiresAt,
      templateId,
      templateName,
      createdAt: Date.now()
    }

    // In production, you would store this in a database
    // For now, we'll use a simple in-memory store
    if (!global.paymentRequests) {
      global.paymentRequests = new Map()
    }
    global.paymentRequests.set(paymentId, paymentRequest)

    return NextResponse.json(paymentRequest)
  } catch (error) {
    console.error('Error creating payment request:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Mock function to generate a Bitcoin testnet address
function generateMockBitcoinAddress(): string {
  // This is a mock address for demonstration
  // In production, BTCPay Server would provide the actual address
  const testnetAddresses = [
    'tb1qw508d6qejxtdg4y5r3zarvary0c5xw7kxpjzsx',
    'tb1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3q0sL5k7',
    'tb1qqqqqp399et2xygdj5xreqhjjvcmzhxw4aywxecjdzew6hylgvsesrxh6hy'
  ]
  
  return testnetAddresses[Math.floor(Math.random() * testnetAddresses.length)]
}

// Extend global type for TypeScript
declare global {
  var paymentRequests: Map<string, any> | undefined
}
