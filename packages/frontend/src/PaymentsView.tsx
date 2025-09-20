import type { Payment } from './App'

const getHighlightClass = (dateString: string): string => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  tomorrow.setHours(0, 0, 0, 0)

  const parts = dateString.split('-').map((s) => parseInt(s, 10))
  const paymentDate = new Date(parts[0], parts[1] - 1, parts[2])

  if (paymentDate.getTime() === today.getTime()) {
    return 'bg-green-800' // Today
  }

  if (paymentDate.getTime() === tomorrow.getTime()) {
    return 'bg-yellow-800' // Tomorrow
  }

  return ''
}

interface PaymentsViewProps {
  recipient: string
  onRecipientChange: (value: string) => void
  startDate: string
  onStartDateChange: (value: string) => void
  endDate: string
  onEndDateChange: (value: string) => void
  pending: boolean
  onPendingChange: (value: boolean) => void
  data: Payment[]
  loading: boolean
  error: string | null
}

export function PaymentsView({
  recipient,
  onRecipientChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
  pending,
  onPendingChange,
  data,
  loading,
  error,
}: PaymentsViewProps) {
  if (loading) {
    return <div className="flex justify-center items-center h-screen text-xl bg-gray-900 text-gray-200">Loading payments...</div>
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-xl text-red-400 bg-gray-900">Error: {error}</div>
  }

  return (
    <div className="container mx-auto p-4 bg-gray-900 text-gray-200">
      <h1 className="text-3xl font-bold mb-6 text-center">Payments</h1>

      <div className="mb-6 p-4 bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-3">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="recipient" className="block text-sm font-medium text-gray-300">Recipient</label>
            <input
              type="text"
              id="recipient"
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50"
              value={recipient}
              onChange={(e) => onRecipientChange(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-300">Start Date</label>
            <input
              type="date"
              id="startDate"
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50"
              value={startDate}
              onChange={(e) => onStartDateChange(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-300">End Date</label>
            <input
              type="date"
              id="endDate"
              className="mt-1 block w-full rounded-md bg-gray-700 border-gray-600 text-white shadow-sm focus:border-indigo-500 focus:ring focus:ring-indigo-500 focus:ring-opacity-50"
              value={endDate}
              onChange={(e) => onEndDateChange(e.target.value)}
            />
          </div>
          <div className="flex items-end">
            <input
              type="checkbox"
              id="pending"
              className="h-4 w-4 text-indigo-600 bg-gray-700 border-gray-600 rounded focus:ring-indigo-500"
              checked={pending}
              onChange={(e) => onPendingChange(e.target.checked)}
            />
            <label htmlFor="pending" className="ml-2 block text-sm font-medium text-gray-300">Pending Only</label>
          </div>
        </div>
      </div>

      {data.length > 0 && (
        <div className="mb-6 p-4 bg-blue-900 rounded-lg shadow-md text-right">
          <p className="text-xl font-semibold text-blue-200">
            Total Amount: ${data.reduce((sum, payment) => sum + payment.amount, 0).toFixed(2)}
          </p>
        </div>
      )}

      {data.length === 0 && !loading ? (
        <p className="text-center text-gray-400">No payments found with the current filters.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-gray-800 shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-700 text-gray-100">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Recipient</th>
                <th className="py-3 px-4 text-left">Amount</th>
                <th className="py-3 px-4 text-left">Scheduled Date</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {data.map((payment) => {
                const highlightClass = getHighlightClass(payment.scheduled_date)
                const dateParts = payment.scheduled_date.split('-').map((s) => parseInt(s, 10))
                const displayDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2])

                return (
                  <tr key={payment.id} className={`border-b border-gray-700 hover:bg-gray-700 ${highlightClass}`}>
                    <td className="py-3 px-4">{payment.id}</td>
                    <td className="py-3 px-4">{payment.recipient}</td>
                    <td className="py-3 px-4">${payment.amount.toFixed(2)}</td>
                    <td className="py-3 px-4">{displayDate.toLocaleDateString()}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}