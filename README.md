# Loan EMI Calculator

A simple, beginner-friendly React app that calculates the monthly EMI (Equated Monthly Instalment) for a loan, along with the total interest and total amount payable.

## Features

- Enter loan amount (₹), annual interest rate (%) and loan tenure (years)
- Calculates Monthly EMI, Total Interest Payable and Total Payment
- Amounts shown in Indian currency format (e.g. ₹1,23,456.78)
- Handles a 0% interest rate without dividing by zero
- Input validation with an error message under each field
- Responsive layout for mobile and desktop

## Technologies Used

- [React](https://react.dev/) (functional components and `useState`)
- [Vite](https://vite.dev/) (dev server and build tool)
- Plain CSS

## Run Locally

You need [Node.js](https://nodejs.org/) installed (version 20.19+ or 22.12+, as required by Vite).

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/emi-calculator.git
cd emi-calculator

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

To create a production build, run `npm run build`. The output goes to the `dist/` folder.

## EMI Formula

```
EMI = P × R × (1 + R)^N / ((1 + R)^N − 1)
```

- **P**: principal (the loan amount)
- **R**: monthly interest rate = annual rate ÷ 12 ÷ 100 (e.g. 12% per year → 0.01 per month)
- **N**: number of monthly instalments = years × 12

If the interest rate is 0%, the formula would divide by zero, so the app uses **EMI = P ÷ N** instead (the loan is split into equal payments).

From the EMI:

- **Total Payment** = EMI × N
- **Total Interest** = Total Payment − P

Example: ₹5,00,000 at 10% for 5 years → EMI ₹10,623.52, total interest ₹1,37,411.34, total payment ₹6,37,411.34.

## Project Structure

```
src/
├── main.jsx                   # Entry point
├── App.jsx                    # Page layout and heading
├── App.css                    # Styles
├── components/
│   └── EmiCalculator.jsx      # Inputs, validation and results
└── utils/
    └── calculateEmi.js        # EMI calculation logic
```
