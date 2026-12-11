import { useMemo, useState } from 'react';

const INITIAL_VALUES = { amount: '500000', rate: '10.5', tenure: '5' };

const formatCurrency = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(value);

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  if (!values.amount || Number.isNaN(amount) || amount < 1000 || amount > 100000000) {
    errors.amount = 'Enter an amount between ₹1,000 and ₹10 crore.';
  }
  if (values.rate === '' || Number.isNaN(rate) || rate < 0 || rate > 100) {
    errors.rate = 'Enter an annual rate between 0% and 100%.';
  }
  if (!values.tenure || Number.isNaN(tenure) || !Number.isInteger(tenure) || tenure < 1 || tenure > 50) {
    errors.tenure = 'Enter whole years between 1 and 50.';
  }
  return errors;
}

function calculateEmi(values) {
  const principal = Number(values.amount);
  const monthlyRate = Number(values.rate) / 1200;
  const months = Number(values.tenure) * 12;
  const emi = monthlyRate === 0
    ? principal / months
    : (principal * monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export default function App() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [touched, setTouched] = useState({});
  const errors = useMemo(() => validate(values), [values]);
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
          <p className="subtitle">See your estimated monthly repayment before you borrow.</p>
        </header>

        <div className="content-grid">
          <form className="form-card" noValidate onSubmit={(event) => event.preventDefault()}>
            <div className="form-heading">
              <h2>Loan details</h2>
              <button className="reset" type="button" onClick={reset}>Reset</button>
            </div>

            <Field label="Loan amount" name="amount" prefix="₹" value={values.amount} onChange={updateField}
              onBlur={markTouched} error={touched.amount && errors.amount} inputMode="numeric" />
            <Field label="Annual interest rate" name="rate" suffix="%" value={values.rate} onChange={updateField}
              onBlur={markTouched} error={touched.rate && errors.rate} inputMode="decimal" step="0.01" />
            <Field label="Loan tenure" name="tenure" suffix="years" value={values.tenure} onChange={updateField}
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

function Field({ label, name, prefix, suffix, value, onChange, onBlur, error, ...inputProps }) {
  const id = `field-${name}`;
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    <div className={`input-wrap${error ? ' has-error' : ''}`}>
      {prefix && <span className="input-affix">{prefix}</span>}
      <input id={id} name={name} type="number" min="0" value={value} onChange={onChange} onBlur={onBlur}
        aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...inputProps} />
      {suffix && <span className="input-affix suffix">{suffix}</span>}
    </div>
    {error && <p id={`${id}-error`} className="error" role="alert">{error}</p>}
  </div>;
}
