import { useMemo, useState } from 'react';
import InputField from './components/InputField';
import { calculateEmi, formatCurrency, INITIAL_VALUES, validateLoan } from './utils/emi';

export default function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const errors = useMemo(() => validateLoan(values), [values]);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid ? calculateEmi(values) : null;


  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function markTouched(event) {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  }

  function reset() {
    setValues(INITIAL_VALUES);
    setTouched({});
  }

  return (
    <main className="page-shell">
      <section className="calculator" aria-labelledby="page-title">
        <header className="hero">
          <p className="eyebrow">PLAN WITH CONFIDENCE</p>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p className="subtitle">See your estimated monthly repayment before you borrow .</p>
        </header>

        <div className="content-grid">
          <form className="form-card" noValidate onSubmit={(event) => event.preventDefault()}>
            <div className="form-heading">
              <h2>Loan details</h2>
              <button className="reset" type="button" onClick={reset}>Reset</button>
            </div>

            <InputField label="Loan amount" name="amount" prefix="₹" value={values.amount} onChange={updateField}
              onBlur={markTouched} error={touched.amount && errors.amount} inputMode="numeric" />
            <InputField label="Annual interest rate" name="rate" suffix="%" value={values.rate} onChange={updateField}
              onBlur={markTouched} error={touched.rate && errors.rate} inputMode="decimal" step="0.01" />
            <InputField label="Loan tenure" name="tenure" suffix="years" value={values.tenure} onChange={updateField}
              onBlur={markTouched} error={touched.tenure && errors.tenure} inputMode="numeric" step="1" />

            <p className="helper">Interest is calculated monthly on a reducing balance.</p>
          </form>

          <aside className="result-card" aria-live="polite" aria-label="EMI calculation results">
            {result ? <>
              <p className="result-label">Your estimated monthly EMI</p>
              <output className="emi">{formatCurrency(result.emi)}</output>
              <p className="per-month">per month</p>
              <div className="divider" />
              <dl className="breakdown">
                <div><dt>Principal amount</dt><dd>{formatCurrency(Number(values.amount))}</dd></div>
                <div><dt>Total interest</dt><dd>{formatCurrency(result.totalInterest)}</dd></div>
                <div className="total"><dt>Total amount payable</dt><dd>{formatCurrency(result.totalPayment)}</dd></div>
              </dl>
            </> : <>
              <p className="result-label">Calculation unavailable</p>
              <p className="invalid-message">Please correct the highlighted fields to see your estimated repayment.</p>
            </>}
          </aside>
        </div>
        <p className="disclaimer">This is an indicative calculation only. Actual EMI and loan terms may vary by lender.</p>
      </section>
    </main>
  );
}
