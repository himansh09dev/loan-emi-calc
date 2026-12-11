import { useState } from 'react'
import { calculateEmi } from '../utils/calculateEmi.js'

// Formats a number as Indian Rupees, e.g. 123456.7 -> ₹1,23,456.70
function formatRupees(amount) {
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  })
}

function validateInputs(loanAmount, interestRate, tenureYears) {
  const errors = {}

  if (loanAmount.trim() === '' || !Number.isFinite(Number(loanAmount))) {
    errors.loanAmount = 'Please enter a valid loan amount.'
  } else if (Number(loanAmount) <= 0) {
    errors.loanAmount = 'Loan amount must be greater than 0.'
  }

  if (interestRate.trim() === '' || !Number.isFinite(Number(interestRate))) {
    errors.interestRate = 'Please enter a valid interest rate.'
  } else if (Number(interestRate) < 0) {
    errors.interestRate = 'Interest rate cannot be negative.'
  } else if (Number(interestRate) > 100) {
    errors.interestRate = 'Interest rate cannot be more than 100%.'
  }

  if (tenureYears.trim() === '' || !Number.isFinite(Number(tenureYears))) {
    errors.tenureYears = 'Please enter a valid loan tenure.'
  } else if (Number(tenureYears) <= 0) {
    errors.tenureYears = 'Loan tenure must be greater than 0.'
  } else if (Number(tenureYears) > 50) {
    errors.tenureYears = 'Loan tenure cannot be more than 50 years.'
  } else if (!Number.isInteger(Number(tenureYears) * 12)) {
    errors.tenureYears =
      'Tenure must be a whole number of months (e.g. 1, 1.5 or 2.25 years).'
  }

  return errors
}

function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [tenureYears, setTenureYears] = useState('')

  const [errors, setErrors] = useState({})

  const [result, setResult] = useState(null)

  function handleCalculate(event) {
    event.preventDefault()

    const newErrors = validateInputs(loanAmount, interestRate, tenureYears)
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setResult(null)
      return
    }

    setResult(
      calculateEmi(Number(loanAmount), Number(interestRate), Number(tenureYears))
    )
  }

  return (
    <div className="calculator">
      <form onSubmit={handleCalculate} noValidate>
        <div className="field">
          <label htmlFor="loanAmount">Loan Amount (₹)</label>
          <input
            id="loanAmount"
            type="number"
            value={loanAmount}
            onChange={(event) => setLoanAmount(event.target.value)}
            placeholder="e.g. 500000"
            className={errors.loanAmount ? 'input-error' : ''}
          />
          {errors.loanAmount && <p className="error">{errors.loanAmount}</p>}
        </div>

        <div className="field">
          <label htmlFor="interestRate">Annual Interest Rate (%)</label>
          <input
            id="interestRate"
            type="number"
            value={interestRate}
            onChange={(event) => setInterestRate(event.target.value)}
            placeholder="e.g. 8.5"
            className={errors.interestRate ? 'input-error' : ''}
          />
          {errors.interestRate && <p className="error">{errors.interestRate}</p>}
        </div>

        <div className="field">
          <label htmlFor="tenureYears">Loan Tenure (years)</label>
          <input
            id="tenureYears"
            type="number"
            value={tenureYears}
            onChange={(event) => setTenureYears(event.target.value)}
            placeholder="e.g. 20"
            className={errors.tenureYears ? 'input-error' : ''}
          />
          {errors.tenureYears && <p className="error">{errors.tenureYears}</p>}
        </div>

        <button type="submit">Calculate EMI</button>
      </form>

      {result && (
        <div className="results">
          <div className="result-row">
            <span>Monthly EMI</span>
            <strong>{formatRupees(result.monthlyEmi)}</strong>
          </div>
          <div className="result-row">
            <span>Total Interest Payable</span>
            <strong>{formatRupees(result.totalInterest)}</strong>
          </div>
          <div className="result-row">
            <span>Total Payment (Principal + Interest)</span>
            <strong>{formatRupees(result.totalPayment)}</strong>
          </div>
        </div>
      )}
    </div>
  )
}

export default EmiCalculator
