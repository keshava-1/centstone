import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import industries from '@/data/industries.json';
import services from '@/data/services.json';
import {
  MAX_MESSAGE_LENGTH,
  focusFirstInvalidField,
  submitToSheets,
  validateCompany,
  validateConsent,
  validateHiringType,
  validateIndustry,
  validateMessage,
  validateName,
  validatePhone,
  validateRolesCount,
  validateWorkEmail,
} from '@/utils/formHelpers.js';
import {
  CharacterCounter,
  FieldError,
  FormStatusBanner,
  HoneypotField,
  SubmitButton,
  inputClassName,
} from './FormPrimitives.jsx';

const FIELD_ORDER = [
  'name',
  'company',
  'email',
  'phone',
  'industry',
  'hiringType',
  'rolesCount',
  'message',
  'consent',
];

const VALIDATORS = {
  name: validateName,
  company: validateCompany,
  email: validateWorkEmail,
  phone: validatePhone,
  industry: validateIndustry,
  hiringType: validateHiringType,
  rolesCount: validateRolesCount,
  message: validateMessage,
  consent: validateConsent,
};

const INITIAL_STATE = {
  name: '',
  company: '',
  email: '',
  phone: '',
  industry: '',
  hiringType: '',
  rolesCount: '1',
  message: '',
  consent: false,
  botField: '',
};

export default function EmployerEnquiryForm() {
  const [values, setValues] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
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
    const allTouched = Object.fromEntries(FIELD_ORDER.map((k) => [k, true]));
    setTouched(allTouched);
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
        form: 'employer-enquiry',
        fields: {
          name: values.name,
          company: values.company,
          email: values.email,
          phone: values.phone,
          industry: values.industry,
          hiringType: values.hiringType,
          rolesCount: values.rolesCount,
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
          successTitle="Requirement received"
          successMessage="Thank you for reaching out. Our team has received your hiring requirement and will follow up using the contact details you provided."
        />
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      name="employer-enquiry"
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
          <label htmlFor="emp-name" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="emp-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={60}
            autoComplete="name"
            placeholder="Alex Rivera"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'emp-name-err' : undefined}
            className={inputClassName(Boolean(errors.name))}
            required
          />
          <FieldError id="emp-name-err" message={errors.name} />
        </div>

        <div>
          <label htmlFor="emp-company" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Company <span className="text-accent">*</span>
          </label>
          <input
            id="emp-company"
            name="company"
            type="text"
            value={values.company}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={100}
            autoComplete="organization"
            placeholder="Your organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'emp-company-err' : undefined}
            className={inputClassName(Boolean(errors.company))}
            required
          />
          <FieldError id="emp-company-err" message={errors.company} />
        </div>

        <div>
          <label htmlFor="emp-email" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Work email <span className="text-accent">*</span>
          </label>
          <input
            id="emp-email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={100}
            inputMode="email"
            autoComplete="email"
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'emp-email-err' : undefined}
            className={inputClassName(Boolean(errors.email))}
            required
          />
          <FieldError id="emp-email-err" message={errors.email} />
        </div>

        <div>
          <label htmlFor="emp-phone" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Phone number <span className="text-accent">*</span>
          </label>
          <input
            id="emp-phone"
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
            aria-describedby={errors.phone ? 'emp-phone-err' : undefined}
            className={inputClassName(Boolean(errors.phone))}
            required
          />
          <FieldError id="emp-phone-err" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="emp-industry" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Industry <span className="text-accent">*</span>
          </label>
          <select
            id="emp-industry"
            name="industry"
            value={values.industry}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'emp-industry-err' : undefined}
            className={inputClassName(Boolean(errors.industry))}
            required
          >
            <option value="">Select an industry</option>
            {industries.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <FieldError id="emp-industry-err" message={errors.industry} />
        </div>

        <div>
          <label htmlFor="emp-hiringType" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Hiring type <span className="text-accent">*</span>
          </label>
          <select
            id="emp-hiringType"
            name="hiringType"
            value={values.hiringType}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.hiringType)}
            aria-describedby={errors.hiringType ? 'emp-hiringType-err' : undefined}
            className={inputClassName(Boolean(errors.hiringType))}
            required
          >
            <option value="">Select hiring model</option>
            {services.map((service) => (
              <option key={service.slug} value={service.name}>
                {service.name}
              </option>
            ))}
          </select>
          <FieldError id="emp-hiringType-err" message={errors.hiringType} />
        </div>
      </div>

      <div className="sm:w-1/2">
        <label htmlFor="emp-rolesCount" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Number of roles <span className="text-accent">*</span>
        </label>
        <input
          id="emp-rolesCount"
          name="rolesCount"
          type="number"
          min={1}
          max={500}
          step={1}
          inputMode="numeric"
          value={values.rolesCount}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(errors.rolesCount)}
          aria-describedby={errors.rolesCount ? 'emp-rolesCount-err' : undefined}
          className={inputClassName(Boolean(errors.rolesCount))}
          required
        />
        <FieldError id="emp-rolesCount-err" message={errors.rolesCount} />
      </div>

      <div>
        <label htmlFor="emp-message" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Role details &amp; timeline <span className="text-accent">*</span>
        </label>
        <textarea
          id="emp-message"
          name="message"
          rows={4}
          minLength={10}
          maxLength={MAX_MESSAGE_LENGTH}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Outline the role titles, key skills, location, and target start date..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'emp-message-err' : undefined}
          className={inputClassName(Boolean(errors.message))}
          required
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <FieldError id="emp-message-err" message={errors.message} />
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
            aria-describedby={errors.consent ? 'emp-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-border accent-accent"
            required
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="text-accent font-semibold hover:underline">
              Privacy Notice
            </Link>{' '}
            and consent to Centstone using these details to respond to my hiring enquiry.{' '}
            <span className="text-accent">*</span>
          </span>
        </label>
        <FieldError id="emp-consent-err" message={errors.consent} />
      </div>

      <div className="pt-2">
        <SubmitButton
          isSubmitting={status === 'submitting'}
          label="Submit requirement"
          submittingLabel="Sending..."
        />
      </div>
    </form>
  );
}
