import { useEffect, useState } from 'react'
import './App.css'
import './index.css'
import { PaymentsView } from './PaymentsView'

function App() {
  const [recipient, setRecipient] = useState('')
  const [startDate, setStartDate] = useState('')
  const debouncedRecipient = useDebounce(recipient, 600)
  const [endDate, setEndDate] = useState('')
  const [pending, setPending] = useState(true)

  const filters = { recipient: debouncedRecipient, startDate, endDate, pending }
  const { data, loading, error } = useRequest(filters)

  const handleRecipientChange = (value: string) => {
    setRecipient(value)
  }

  const handleStartDateChange = (newStartDate: string) => {
    setStartDate(newStartDate)
    if (endDate && new Date(newStartDate) > new Date(endDate)) {
      setEndDate('')
    }
    if (newStartDate) {
      setPending(false)
    }
  }

  const handleEndDateChange = (newEndDate: string) => {
    setEndDate(newEndDate)
    if (startDate && new Date(startDate) > new Date(newEndDate)) {
      setStartDate('')
    }
    if (newEndDate) {
      setPending(false)
    }
  }

  const handlePendingChange = (newPending: boolean) => {
    setPending(newPending)
    if (newPending) {
      setStartDate('')
      setEndDate('')
    }
  }

  return (
    <PaymentsView
      recipient={recipient}
      onRecipientChange={handleRecipientChange}
      startDate={startDate}
      onStartDateChange={handleStartDateChange}
      endDate={endDate}
      onEndDateChange={handleEndDateChange}
      pending={pending}
      onPendingChange={handlePendingChange}
      data={data}
      loading={loading}
      error={error}
    />
  )
}

export interface Payment {
  id: string
  recipient: string
  amount: number
  scheduled_date: string
}

const useRequest = (filters: { recipient: string, startDate: string, endDate: string, pending: boolean }) => {
  const [data, setData] = useState<Payment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (filters.recipient) params.append('recipient', filters.recipient)
        if (filters.startDate) params.append('startDate', filters.startDate)
        if (filters.endDate) params.append('endDate', filters.endDate)
        if (filters.pending) params.append('pending', 'true')

        const url = `/api/payments?${params.toString()}`
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const result = await response.json()
        setData(result)
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message)
        } else {
          setError('An unknown error occurred')
        }
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [filters.recipient, filters.startDate, filters.endDate, filters.pending])

  return { data, loading, error }
}

const useDebounce = <T,>(value: T, delay: number): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export default App;