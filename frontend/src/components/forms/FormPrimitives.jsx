import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export function inputClassName(hasError = false) {
  return `w-full px-3.5 py-2.5 rounded-[6px] bg-white border text-[16px] text-ink-950 placeholder:text-muted/75 transition-colors duration-200 ${
    hasError
      ? 'border-accent focus:border-accent focus:outline-accent'
      : 'border-border hover:border-border-strong focus:border-accent'
  }`;
}

export function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[13px] font-medium text-accent flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export function CharacterCounter({ count, max = 1000 }) {
  return (
    <p className="mt-1 text-[13px] text-muted text-right tabular-nums">
      {count} / {max}
    </p>
  );
}

export function HoneypotField({ value, onChange }) {
  return (
    <p className="hidden" aria-hidden="true">
      <label>
        Do not fill this out if you are human:
        <input
          type="text"
          name="bot-field"
          value={value}
          onChange={onChange}
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
    </p>
  );
}

export function FormStatusBanner({ status, successTitle, successMessage, errorMessage }) {
  if (status === 'success') {
    return (
      <div
        role="status"
        className="rounded-[6px] border border-ink-950/20 bg-surface p-5 text-ink-950 flex items-start gap-3 shadow-xs"
      >
        <CheckCircle2 className="w-5 h-5 text-ink-950 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-[16px] font-bold">{successTitle}</h3>
          <p className="text-[16px] text-muted mt-1 leading-relaxed">{successMessage}</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div
        role="alert"
        className="rounded-[6px] border border-accent/30 bg-accent-light p-4 text-ink-950 flex items-start gap-3"
      >
        <AlertCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-[16px] font-bold">Could not submit form</h3>
          <p className="text-[15px] text-ink-800 mt-0.5 leading-relaxed">
            {errorMessage || 'Please check your connection and try again.'}
          </p>
        </div>
      </div>
    );
  }

  return null;
}

export function SubmitButton({ isSubmitting, label, submittingLabel = 'Sending...' }) {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto h-12 px-6 rounded-[6px] bg-accent hover:bg-accent-hover hover:shadow-[0_8px_24px_-8px_rgba(242,16,28,0.45)] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-[16px] transition-all duration-200 cursor-pointer"
    >
      {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
      <span>{isSubmitting ? submittingLabel : label}</span>
    </button>
  );
}
