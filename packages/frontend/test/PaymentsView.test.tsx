import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { PaymentsView } from '../src/PaymentsView'
import '@testing-library/jest-dom/vitest'
import type { Payment } from '../src/App'

const mockPayments: Payment[] = [
  { id: '1', recipient: 'Alice', amount: 100, scheduled_date: '2025-01-01' },
  { id: '2', recipient: 'Bob', amount: 200, scheduled_date: '2025-01-02' },
]

const mockProps = {
  recipient: '',
  onRecipientChange: vi.fn(),
  startDate: '',
  onStartDateChange: vi.fn(),
  endDate: '',
  onEndDateChange: vi.fn(),
  pending: false,
  onPendingChange: vi.fn(),
  data: [],
  loading: false,
  error: null,
}

describe('PaymentsView', () => {
  it('should render loading state', () => {
    render(<PaymentsView {...mockProps} loading={true} />)
    expect(screen.getByText('Loading payments...')).toBeInTheDocument()
  })

  it('should render error state', () => {
    render(<PaymentsView {...mockProps} error="Failed to fetch" />)
    expect(screen.getByText('Error: Failed to fetch')).toBeInTheDocument()
  })

  it('should render no payments message when data is empty', () => {
    render(<PaymentsView {...mockProps} />)
    expect(screen.getByText('No payments found with the current filters.')).toBeInTheDocument()
  })

  it('should render payments table and total amount', () => {
    render(<PaymentsView {...mockProps} data={mockPayments} />)
    
    expect(screen.getByText('Alice')).toBeInTheDocument()
    expect(screen.getByText('Bob')).toBeInTheDocument()
    expect(screen.getByText('$100.00')).toBeInTheDocument()
    expect(screen.getByText('$200.00')).toBeInTheDocument()
    expect(screen.getByText('Total Amount: $300.00')).toBeInTheDocument()
  })

  it('should call onRecipientChange on recipient input', async () => {
    const user = userEvent.setup()
    render(<PaymentsView {...mockProps} />)
    
    const recipientInput = screen.getByLabelText('Recipient')
    await user.type(recipientInput, 'test')
    
    expect(mockProps.onRecipientChange).toHaveBeenCalled()
  })

  it('should call onStartDateChange on start date input', async () => {
    const user = userEvent.setup()
    render(<PaymentsView {...mockProps} />)
    
    const startDateInput = screen.getByLabelText('Start Date')
    await user.type(startDateInput, '2025-01-01')

    expect(mockProps.onStartDateChange).toHaveBeenCalled()
  })

  it('should call onEndDateChange on end date input', async () => {
    const user = userEvent.setup()
    render(<PaymentsView {...mockProps} />)
    
    const endDateInput = screen.getByLabelText('End Date')
    await user.type(endDateInput, '2025-01-31')

    expect(mockProps.onEndDateChange).toHaveBeenCalled()
  })

  it('should call onPendingChange on pending checkbox click', async () => {
    const user = userEvent.setup()
    render(<PaymentsView {...mockProps} />)
    
    const pendingCheckbox = screen.getByLabelText('Pending Only')
    await user.click(pendingCheckbox)
    
    expect(mockProps.onPendingChange).toHaveBeenCalledWith(true)
  })
})
