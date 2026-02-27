import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import createMollieClient from '@mollie/api-client'
import cors from 'cors'

admin.initializeApp()

const corsHandler = cors({ origin: true })

// Initialize Mollie client
const mollieClient = createMollieClient({
  apiKey: process.env.MOLLIE_API_KEY || functions.config().mollie?.api_key || '',
})

// Base URL for redirects (set in Firebase config)
const getBaseUrl = () => process.env.BASE_URL || functions.config().app?.base_url || 'http://localhost:5173'

/**
 * Create a Mollie checkout session
 * Requires authenticated user (Firebase ID token)
 */
export const createCheckout = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    // Only allow POST
    if (req.method !== 'POST') {
      res.status(405).send('Method not allowed')
      return
    }

    try {
      // Verify Firebase ID token
      const authHeader = req.headers.authorization
      if (!authHeader?.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }

      const idToken = authHeader.split('Bearer ')[1]
      const decodedToken = await admin.auth().verifyIdToken(idToken)
      const userId = decodedToken.uid
      const userEmail = decodedToken.email || ''

      // Create Mollie payment
      const payment = await mollieClient.payments.create({
        amount: {
          currency: 'EUR',
          value: '9.99',
        },
        description: 'GrantGrab - Lifetime Access',
        redirectUrl: `${getBaseUrl()}/success`,
        webhookUrl: `${getBaseUrl()}/api/mollie-webhook`,
        metadata: {
          userId,
          userEmail,
        },
      })

      res.json({
        checkoutUrl: payment.getCheckoutUrl(),
        paymentId: payment.id,
      })
    } catch (error) {
      console.error('Error creating checkout:', error)
      res.status(500).json({ error: 'Failed to create checkout session' })
    }
  })
})

/**
 * Mollie webhook handler
 * Called by Mollie when payment status changes
 */
export const mollieWebhook = functions.https.onRequest(async (req, res) => {
  // Only allow POST
  if (req.method !== 'POST') {
    res.status(405).send('Method not allowed')
    return
  }

  try {
    const paymentId = req.body.id

    if (!paymentId) {
      res.status(400).json({ error: 'Missing payment ID' })
      return
    }

    // Get payment details from Mollie
    const payment = await mollieClient.payments.get(paymentId)

    // Check if payment is successful
    if (payment.status === 'paid') {
      const metadata = payment.metadata as { userId?: string; userEmail?: string }
      const userId = metadata?.userId

      if (userId) {
        // Set custom claim on user
        await admin.auth().setCustomUserClaims(userId, {
          hasPaid: true,
          paymentId: payment.id,
          paidAt: new Date().toISOString(),
        })

        // Store payment record in Firestore
        await admin.firestore().collection('payments').doc(payment.id).set({
          userId,
          email: metadata?.userEmail,
          amount: payment.amount.value,
          currency: payment.amount.currency,
          status: payment.status,
          paidAt: admin.firestore.FieldValue.serverTimestamp(),
          molliePaymentId: payment.id,
        })

        console.log(`Payment successful for user ${userId}`)
      }
    }

    res.status(200).send('OK')
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(500).json({ error: 'Webhook processing failed' })
  }
})

/**
 * Verify payment status (callable from client)
 * Useful for checking if a user has paid after returning from Mollie
 */
export const verifyPayment = functions.https.onCall(async (data, context) => {
  if (!context.auth) {
    throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated')
  }

  const userId = context.auth.uid

  // Get current claims
  const user = await admin.auth().getUser(userId)
  const hasPaid = user.customClaims?.hasPaid === true

  return { hasPaid }
})
