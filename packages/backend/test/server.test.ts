import { describe, expect, it } from 'vitest'
import request from 'supertest'
import app from '../server.ts'
import type { Payment } from '../types.ts'

describe('Payments API', () => {
  it('should return all payments when no filters are applied', async () => {
    const res = await request(app).get('/api/payments')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    expect(res.body.length).toBeGreaterThan(0)
  })

  it('should filter payments by recipient', async () => {
    const res = await request(app).get('/api/payments?recipient=John Doe')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    expect(res.body.every((payment: Payment) => payment.recipient.toLowerCase() === 'john doe')).toBe(true)
  })

  it('should filter payments by startDate', async () => {
    const res = await request(app).get('/api/payments?startDate=2024-01-01')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    expect(res.body.every((payment: Payment) => new Date(payment.scheduled_date) >= new Date('2024-01-01'))).toBe(true)
  })

  it('should filter payments by endDate', async () => {
    const res = await request(app).get('/api/payments?endDate=2024-06-30')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    expect(res.body.every((payment: Payment) => new Date(payment.scheduled_date) <= new Date('2024-06-30'))).toBe(true)
  })

  it('should filter payments by pending status', async () => {
    const res = await request(app).get('/api/payments?pending=true')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    // Assuming 'pending' means scheduled_date is in the future
    expect(res.body.every((payment: Payment) => new Date(payment.scheduled_date) > new Date())).toBe(true)
  })

  it('should filter payments by startDate and endDate', async () => {
    const res = await request(app).get('/api/payments?startDate=2024-03-01&endDate=2024-03-31')
    expect(res.statusCode).toEqual(200)
    expect(res.body).toBeInstanceOf(Array)
    expect(res.body.every((payment: Payment) =>
      new Date(payment.scheduled_date) >= new Date('2024-03-01') &&
      new Date(payment.scheduled_date) <= new Date('2024-03-31')
    )).toBe(true)
  })

  it('should return 400 if pending is true and date filters are present', async () => {
    const res = await request(app).get('/api/payments?pending=true&startDate=2024-01-01')
    expect(res.statusCode).toEqual(400)
    expect(res.body).toHaveProperty('error', 'Cannot filter by date range when filtering by pending payments')
  })

  it('should return 400 if startDate is after endDate', async () => {
    const res = await request(app).get('/api/payments?startDate=2024-03-31&endDate=2024-03-01')
    expect(res.statusCode).toEqual(400)
    expect(res.body).toHaveProperty('error', 'Start date must be before end date')
  })
})
