export default function InputField({ label, name, prefix, suffix, value, onChange, onBlur, error, ...inputProps }) {
  const id = `field-${name}`;

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className={`input-wrap${error ? ' has-error' : ''}`}>
        {prefix && <span className="input-affix">{prefix}</span>}
        <input
          id={id}
          name={name}
          type="number"
          min="0"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...inputProps}
        />
        {suffix && <span className="input-affix suffix">{suffix}</span>}
      </div>
      {error && <p id={`${id}-error`} className="error" role="alert">{error}</p>}
    </div>
  );
}
