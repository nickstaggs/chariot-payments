import 'dotenv/config'
import express from 'express'
import paymentsRouter from './routes/payments.ts'

const port = process.env.PORT || '8081'

const app = express()
app.use(express.json())

app.use('/api/payments', paymentsRouter)

app.listen(port, () => {
    console.log(`API running: http://localhost:${port}`)
})

export default app
