import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MAX_MESSAGE_LENGTH,
  focusFirstInvalidField,
  submitToSheets,
  validateConsent,
  validateEmail,
  validateMessage,
  validateName,
  validatePhone,
  validateUserType,
} from '@/utils/formHelpers.js';
import {
  CharacterCounter,
  FieldError,
  FormStatusBanner,
  HoneypotField,
  SubmitButton,
  inputClassName,
} from './FormPrimitives.jsx';

const FIELD_ORDER = ['name', 'email', 'phone', 'userType', 'message', 'consent'];

const VALIDATORS = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  userType: validateUserType,
  message: validateMessage,
  consent: validateConsent,
};

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  userType: '',
  message: '',
  consent: false,
  botField: '',
};

export default function ContactForm() {
  const [values, setValues] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const isSubmittingRef = useRef(false);

  const validateField = (fieldName, fieldValue) => {
    const validator = VALIDATORS[fieldName];
    return validator ? validator(fieldValue) : '';
  };

  const handleChange = (event) => {
    const { name, type, value, checked } = event.target;
    const fieldName = name === 'bot-field' ? 'botField' : name;
    const nextValue = type === 'checkbox' ? checked : value;
    setValues((prev) => ({
      ...prev,
      [fieldName]: nextValue,
    }));
    if (touched[fieldName] || errors[fieldName]) {
      setErrors((prev) => ({ ...prev, [fieldName]: validateField(fieldName, nextValue) }));
    }
  };

  const handleBlur = (event) => {
    const { name, type, value, checked } = event.target;
    const fieldName = name === 'bot-field' ? 'botField' : name;
    if (!VALIDATORS[fieldName]) return;
    const nextValue = type === 'checkbox' ? checked : value;
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
    setErrors((prev) => ({ ...prev, [fieldName]: validateField(fieldName, nextValue) }));
  };

  const validate = () => {
    const next = {};
    for (const key of FIELD_ORDER) {
      const msg = validateField(key, values[key]);
      if (msg) next[key] = msg;
    }
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmittingRef.current || status === 'submitting') return;
    setTouched(Object.fromEntries(FIELD_ORDER.map((k) => [k, true])));
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      focusFirstInvalidField(event.currentTarget, FIELD_ORDER, validationErrors);
      return;
    }

    isSubmittingRef.current = true;
    setStatus('submitting');
    setErrorMessage('');
    try {
      await submitToSheets({
        form: 'contact',
        fields: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          userType: values.userType,
          message: values.message,
          consent: values.consent,
          'bot-field': values.botField,
        },
      });
      setStatus('success');
      setValues(INITIAL_STATE);
      setErrors({});
      setTouched({});
    } catch (err) {
      setStatus('error');
      setErrorMessage(err?.message || '');
    } finally {
      isSubmittingRef.current = false;
    }
  };

  if (status === 'success') {
    return (
      <div className="space-y-4">
        <FormStatusBanner
          status="success"
          successTitle="Message sent"
          successMessage="Thank you for contacting Centstone. We have received your message and will reply shortly."
        />
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border rounded-xl p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <HoneypotField value={values.botField} onChange={handleChange} />

      {status === 'error' && (
        <FormStatusBanner status="error" errorMessage={errorMessage} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="con-name" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="con-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={60}
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'con-name-err' : undefined}
            className={inputClassName(Boolean(errors.name))}
            required
          />
          <FieldError id="con-name-err" message={errors.name} />
        </div>

        <div>
          <label htmlFor="con-email" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="con-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={100}
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'con-email-err' : undefined}
            className={inputClassName(Boolean(errors.email))}
            required
          />
          <FieldError id="con-email-err" message={errors.email} />
        </div>

        <div>
          <label htmlFor="con-phone" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Phone <span className="text-accent">*</span>
          </label>
          <input
            id="con-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={25}
            inputMode="tel"
            autoComplete="tel"
            placeholder="(555) 123-4567"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'con-phone-err' : undefined}
            className={inputClassName(Boolean(errors.phone))}
            required
          />
          <FieldError id="con-phone-err" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="con-userType" className="block text-xs font-semibold text-ink-950 mb-1.5">
            I am a <span className="text-accent">*</span>
          </label>
          <select
            id="con-userType"
            name="userType"
            value={values.userType}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.userType)}
            aria-describedby={errors.userType ? 'con-userType-err' : undefined}
            className={inputClassName(Boolean(errors.userType))}
            required
          >
            <option value="">Please select</option>
            <option value="Employer">Employer</option>
            <option value="Job Seeker">Job Seeker</option>
          </select>
          <FieldError id="con-userType-err" message={errors.userType} />
        </div>
      </div>

      <div>
        <label htmlFor="con-message" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="con-message"
          name="message"
          rows={4}
          minLength={10}
          maxLength={MAX_MESSAGE_LENGTH}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="How can we help?"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'con-message-err' : undefined}
          className={inputClassName(Boolean(errors.message))}
          required
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <FieldError id="con-message-err" message={errors.message} />
          </div>
          <CharacterCounter count={values.message.trim().length} max={MAX_MESSAGE_LENGTH} />
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-800 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'con-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-border accent-accent"
            required
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="text-accent font-semibold hover:underline">
              Privacy Notice
            </Link>{' '}
            and consent to Centstone replying to my message. <span className="text-accent">*</span>
          </span>
        </label>
        <FieldError id="con-consent-err" message={errors.consent} />
      </div>

      <div className="pt-2">
        <SubmitButton
          isSubmitting={status === 'submitting'}
          label="Send message"
          submittingLabel="Sending..."
        />
      </div>
    </form>
  );
}
