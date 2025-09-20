import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [recipient, setRecipient] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pending, setPending] = useState(true);

  const filters = { recipient, startDate, endDate, pending };
  const { data, loading, error } = useRequest(filters);

  if (loading) {
    return <div className="flex justify-center items-center h-screen text-xl">Loading transactions...</div>;
  }

  if (error) {
    return <div className="flex justify-center items-center h-screen text-xl text-red-500">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Transactions</h1>

      <div className="mb-6 p-4 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-3">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label htmlFor="recipient" className="block text-sm font-medium text-gray-700">Recipient</label>
            <input
              type="text"
              id="recipient"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
              type="date"
              id="startDate"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              value={startDate}
              onChange={(e) => {
                const newStartDate = e.target.value;
                setStartDate(newStartDate);
                if (endDate && new Date(newStartDate) > new Date(endDate)) {
                  setEndDate('');
                }
                if (newStartDate) {
                  setPending(false);
                }
              }}
            />
          </div>
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">End Date</label>
            <input
              type="date"
              id="endDate"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              value={endDate}
              onChange={(e) => {
                const newEndDate = e.target.value;
                setEndDate(newEndDate);
                if (startDate && new Date(startDate) > new Date(newEndDate)) {
                  setStartDate('');
                }
                if (newEndDate) {
                  setPending(false);
                }
              }}
            />
          </div>
          <div className="flex items-end">
            <input
              type="checkbox"
              id="pending"
              className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              checked={pending}
              onChange={(e) => {
                const newPending = e.target.checked;
                setPending(newPending);
                if (newPending) {
                  setStartDate('');
                  setEndDate('');
                }
              }}
            />
            <label htmlFor="pending" className="ml-2 block text-sm font-medium text-gray-700">Pending Only</label>
          </div>
        </div>
      </div>

      {data.length === 0 ? (
        <p className="text-center text-gray-500">No transactions found with the current filters.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Recipient</th>
                <th className="py-3 px-4 text-left">Amount</th>
                <th className="py-3 px-4 text-left">Scheduled Date</th>
                <th className="py-3 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {data.map((transaction) => (
                <tr key={transaction.id} className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="py-3 px-4">{transaction.id}</td>
                  <td className="py-3 px-4">{transaction.recipient}</td>
                  <td className="py-3 px-4">${transaction.amount.toFixed(2)}</td>
                  <td className="py-3 px-4">{new Date(transaction.scheduled_date).toLocaleDateString()}</td>
                  <td className="py-3 px-4"><span className={`px-2 py-1 font-semibold leading-tight rounded-full ${transaction.status === 'pending' ? 'text-yellow-700 bg-yellow-100' : 'text-green-700 bg-green-100'}`}>{transaction.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

interface Transaction {
  id: string;
  recipient: string;
  amount: number;
  scheduled_date: string;
}

const useRequest = (filters: { recipient: string, startDate: string, endDate: string, pending: boolean }) => {
  const [data, setData] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (filters.recipient) params.append('recipient', filters.recipient);
        if (filters.startDate) params.append('startDate', filters.startDate);
        if (filters.endDate) params.append('endDate', filters.endDate);
        if (filters.pending) params.append('pending', 'true');

        const url = `/api/payments?${params.toString()}`;
        const response = await fetch(url)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const result = await response.json()
        setData(result)
      } catch (err: any) {
        setError(err.message)
        console.error(err)
      } finally {
        setLoading(false)
      }
    };

    fetchData()
  }, [filters.recipient, filters.startDate, filters.endDate, filters.pending])

  return { data, loading, error }
}

export default App
