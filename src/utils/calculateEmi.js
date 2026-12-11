export function calculateEmi(principal, annualInterestRate, tenureInYears) {
  const monthlyInterestRate = annualInterestRate / 12 / 100

  const numberOfMonths = tenureInYears * 12

  let monthlyEmi

  if (monthlyInterestRate === 0) {
    monthlyEmi = principal / numberOfMonths
  } else {
    // Standard EMI formula:
    // EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
    const growthFactor = Math.pow(1 + monthlyInterestRate, numberOfMonths)
    monthlyEmi =
      (principal * monthlyInterestRate * growthFactor) / (growthFactor - 1)
  }

  const totalPayment = monthlyEmi * numberOfMonths
  const totalInterest = totalPayment - principal

  return {
    monthlyEmi,
    totalPayment,
    totalInterest,
  }
}
