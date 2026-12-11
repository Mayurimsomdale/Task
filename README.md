# Loan EMI Calculator

A responsive React loan EMI calculator that estimates monthly repayments, total interest, and total amount payable.

## Project structure

```
loan-emi-calculator/
├── public/                 # Browser assets (transparent favicon)
├── src/
│   ├── components/         # Reusable UI components
│   │   └── InputField.jsx
│   ├── utils/              # EMI calculation and validation logic
│   │   └── emi.js
│   ├── App.jsx             # Main application screen
│   ├── main.jsx            # React entry point
│   └── styles.css          # Responsive application styles
├── .gitignore              # Files excluded from GitHub
├── index.html
├── package.json
└── README.md
```

## Features

- Calculates EMI using the standard reducing-balance formula
- Supports zero-interest loans
- Validates loan amount, annual interest rate, and tenure
- Formats figures in Indian Rupees (INR)
- Responsive, keyboard-accessible interface

## Run locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Calculation

For a monthly interest rate `r`, principal `P`, and total monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)`

The calculator uses a simple `P / n` calculation when the interest rate is 0%.

## Notes

Results are estimates for planning purposes. Lenders may use different rounding conventions or charges.
