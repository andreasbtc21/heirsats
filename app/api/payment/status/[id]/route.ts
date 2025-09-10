import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: paymentId } = await params

    if (!paymentId) {
      return NextResponse.json(
        { error: 'Payment ID is required' },
        { status: 400 }
      )
    }

    // In production, you would query your database
    // For now, we'll use the in-memory store
    if (!global.paymentRequests) {
      global.paymentRequests = new Map()
    }

    const paymentRequest = global.paymentRequests.get(paymentId)

    if (!paymentRequest) {
      return NextResponse.json(
        { error: 'Payment request not found' },
        { status: 404 }
      )
    }

    // Check if payment has expired
    if (paymentRequest.status === 'pending' && Date.now() > paymentRequest.expiresAt) {
      paymentRequest.status = 'expired'
      global.paymentRequests.set(paymentId, paymentRequest)
    }

    // In production, you would check the actual payment status with BTCPay Server
    // For demo purposes, we'll simulate a random payment confirmation
    if (paymentRequest.status === 'pending') {
      // Simulate payment confirmation after some time (for demo)
      const timeSinceCreation = Date.now() - paymentRequest.createdAt
      if (timeSinceCreation > 30000) { // 30 seconds for demo
        paymentRequest.status = 'paid'
        global.paymentRequests.set(paymentId, paymentRequest)
      }
    }

    return NextResponse.json({
      id: paymentRequest.id,
      status: paymentRequest.status,
      amount: paymentRequest.amount,
      currency: paymentRequest.currency,
      address: paymentRequest.address,
      expiresAt: paymentRequest.expiresAt
    })
  } catch (error) {
    console.error('Error checking payment status:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
