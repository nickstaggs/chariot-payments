import { Router } from 'express'
import data from '../data/payments.json' with { type: 'json' }
import type { Payment } from '../types.ts'

const router = Router()

router.get('/', (req, res) => {
  const recipient = req.query.recipient
  const startDate = req.query.startDate
  const endDate = req.query.endDate
  const pending = req.query.pending

  if (!!pending && (!!startDate || !!endDate)) {
    return res.status(400).json({ error: 'Cannot filter by date range when filtering by pending payments' })
  }

  if (!!startDate && !!endDate && new Date(startDate as string) > new Date(endDate as string)) {
    return res.status(400).json({ error: 'Start date must be before end date' })
  }

  let results: Payment[] = data

  let filteredResults = results.filter((payment) => {
    if (!!recipient && payment.recipient.toLowerCase() !== (recipient as string).toLowerCase()) {
      return false
    }
    if (!!startDate && new Date(payment.scheduled_date) < new Date(startDate as string)) {
      return false
    }
    if (!!endDate && new Date(payment.scheduled_date) > new Date(endDate as string)) {
      return false
    }
    if (!!pending && new Date(payment.scheduled_date) <= new Date()) {
      return false
    }
    return true
  })

  res.json(filteredResults)
})

export default router