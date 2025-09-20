import 'dotenv/config';
import express from 'express';
import data from './data/transactions.json' with { type: 'json' };
import type { transaction } from './types.ts';
const port = process.env.PORT || '8081'

const app = express();
app.use(express.json());

app.get('/api/payments', (req, res) => {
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

  let results: transaction[] = data;

  let filteredResults = results.filter((transaction) => {
    if (!!recipient && transaction.recipient.toLowerCase() !== (recipient as string).toLowerCase()) {
      return false
    }
    if (!!startDate && new Date(transaction.scheduled_date) < new Date(startDate as string)) {
      return false
    }
    if (!!endDate && new Date(transaction.scheduled_date) > new Date(endDate as string)) {
      return false
    }
    if (!!pending && new Date(transaction.scheduled_date) <= new Date()) {
      return false
    }
    return true;
  })

  res.json(filteredResults);
});

app.listen(port, () => {
    console.log(`API running: http://localhost:${port}`);
});