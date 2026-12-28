import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileUp } from 'lucide-react';
import careerOpenings from '@data/careers.json';
import {
  MAX_MESSAGE_LENGTH,
  focusFirstInvalidField,
  submitToSheets,
  validateConsent,
  validateEmail,
  validateLinkedInUrl,
  validateName,
  validateNote,
  validatePhone,
  validateResumeFile,
  validateRole,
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
  'email',
  'phone',
  'role',
  'linkedinUrl',
  'resume',
  'message',
  'consent',
];

const VALIDATORS = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  role: validateRole,
  linkedinUrl: validateLinkedInUrl,
  message: validateNote,
  consent: validateConsent,
};

const INITIAL_STATE = {
  role: '',
  name: '',
  email: '',
  phone: '',
  linkedinUrl: '',
  message: '',
  consent: false,
  botField: '',
};

export default function CareersApplicationForm({ selectedRole = '' }) {
  const [values, setValues] = useState({ ...INITIAL_STATE, role: selectedRole });
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);
  const isSubmittingRef = useRef(false);

  useEffect(() => {
    if (selectedRole) {
      setValues((prev) => ({ ...prev, role: selectedRole }));
      setErrors((prev) => ({ ...prev, role: '' }));
      setStatus((prev) => (prev === 'success' ? 'idle' : prev));
    }
  }, [selectedRole]);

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

  const handleFileChange = (event) => {
    const files = event.target.files;
    const file = files && files.length === 1 ? files[0] : null;
    setResumeFile(file);
    setTouched((prev) => ({ ...prev, resume: true }));
    const fileErr = validateResumeFile(files && files.length > 0 ? files : null);
    setErrors((prev) => ({ ...prev, resume: fileErr }));
  };

  const handleFileBlur = (event) => {
    const files = event.target.files;
    setTouched((prev) => ({ ...prev, resume: true }));
    const fileErr = validateResumeFile(files && files.length > 0 ? files : resumeFile);
    setErrors((prev) => ({ ...prev, resume: fileErr }));
  };

  const validate = () => {
    const next = {};
    for (const key of FIELD_ORDER) {
      if (key === 'resume') {
        const files = fileInputRef.current?.files;
        const fileError = validateResumeFile(files && files.length > 1 ? files : resumeFile);
        if (fileError) next.resume = fileError;
      } else {
        const msg = validateField(key, values[key]);
        if (msg) next[key] = msg;
      }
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
        form: 'careers-application',
        fields: {
          role: values.role,
          name: values.name,
          email: values.email,
          phone: values.phone,
          linkedinUrl: values.linkedinUrl,
          message: values.message,
          consent: values.consent,
          'bot-field': values.botField,
        },
        file: resumeFile,
      });
      setStatus('success');
      setValues(INITIAL_STATE);
      setResumeFile(null);
      setErrors({});
      setTouched({});
      if (fileInputRef.current) fileInputRef.current.value = '';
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
          successTitle="Application received"
          successMessage="Thank you for your interest in joining Centstone. Our internal hiring team has received your details and resume."
        />
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form
      name="careers-application"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border rounded-xl p-6 sm:p-8 space-y-5 shadow-[var(--shadow-soft)]"
    >
      <HoneypotField value={values.botField} onChange={handleChange} />

      {values.role && (
        <div className="rounded-lg bg-surface border border-border px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              Applying for Centstone internal role
            </p>
            <p className="text-sm font-bold text-ink-950">{values.role}</p>
          </div>
          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white border border-border text-[11px] font-semibold text-ink-800">
            Sample
          </span>
        </div>
      )}

      {status === 'error' && (
        <FormStatusBanner status="error" errorMessage={errorMessage} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="car-name" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="car-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={60}
            autoComplete="name"
            placeholder="Samira Nair"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'car-name-err' : undefined}
            className={inputClassName(Boolean(errors.name))}
            required
          />
          <FieldError id="car-name-err" message={errors.name} />
        </div>

        <div>
          <label htmlFor="car-email" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="car-email"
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
            aria-describedby={errors.email ? 'car-email-err' : undefined}
            className={inputClassName(Boolean(errors.email))}
            required
          />
          <FieldError id="car-email-err" message={errors.email} />
        </div>

        <div>
          <label htmlFor="car-phone" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Phone <span className="text-accent">*</span>
          </label>
          <input
            id="car-phone"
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
            aria-describedby={errors.phone ? 'car-phone-err' : undefined}
            className={inputClassName(Boolean(errors.phone))}
            required
          />
          <FieldError id="car-phone-err" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="car-role" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Role <span className="text-accent">*</span>
          </label>
          <select
            id="car-role"
            name="role"
            value={values.role}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? 'car-role-err' : undefined}
            className={inputClassName(Boolean(errors.role))}
            required
          >
            <option value="">Select a Centstone opening</option>
            {careerOpenings.map((opening) => (
              <option key={opening.id} value={opening.title}>
                {opening.title} — {opening.location}
              </option>
            ))}
          </select>
          <FieldError id="car-role-err" message={errors.role} />
        </div>
      </div>

      <div>
        <label htmlFor="car-linkedinUrl" className="block text-xs font-semibold text-ink-950 mb-1.5">
          LinkedIn URL (optional)
        </label>
        <input
          id="car-linkedinUrl"
          name="linkedinUrl"
          type="url"
          value={values.linkedinUrl}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={200}
          inputMode="url"
          autoComplete="url"
          placeholder="https://www.linkedin.com/in/your-profile"
          aria-invalid={Boolean(errors.linkedinUrl)}
          aria-describedby={errors.linkedinUrl ? 'car-linkedinUrl-err' : undefined}
          className={inputClassName(Boolean(errors.linkedinUrl))}
        />
        <FieldError id="car-linkedinUrl-err" message={errors.linkedinUrl} />
      </div>

      <div>
        <label htmlFor="car-resume" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Resume (PDF or DOCX, max 5 MB) <span className="text-accent">*</span>
        </label>
        <div
          className={`rounded-lg border border-dashed p-4 bg-surface transition-colors ${
            errors.resume ? 'border-accent' : 'border-border'
          }`}
        >
          <input
            ref={fileInputRef}
            id="car-resume"
            name="resume"
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            onBlur={handleFileBlur}
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={errors.resume ? 'car-resume-err' : undefined}
            className="block w-full text-xs text-ink-800 file:mr-3 file:py-2 file:px-3.5 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-ink-950 file:text-white hover:file:bg-ink-800 file:cursor-pointer"
            required
          />
          {resumeFile && !errors.resume && (
            <p className="mt-2 text-xs text-ink-800 flex items-center gap-1.5">
              <FileUp className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
              <span className="truncate font-medium">{resumeFile.name}</span>
              <span className="text-muted shrink-0">
                ({(resumeFile.size / 1024 / 1024).toFixed(2)} MB)
              </span>
            </p>
          )}
        </div>
        <FieldError id="car-resume-err" message={errors.resume} />
      </div>

      <div>
        <label htmlFor="car-message" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Message (optional)
        </label>
        <textarea
          id="car-message"
          name="message"
          rows={3}
          maxLength={MAX_MESSAGE_LENGTH}
          value={values.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Tell us a bit about your recruiting, sourcing, or account management experience..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'car-message-err' : undefined}
          className={inputClassName(Boolean(errors.message))}
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <FieldError id="car-message-err" message={errors.message} />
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
            aria-describedby={errors.consent ? 'car-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-border accent-accent"
            required
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="text-accent font-semibold hover:underline">
              Privacy Notice
            </Link>{' '}
            and consent to my application being reviewed by Centstone. <span className="text-accent">*</span>
          </span>
        </label>
        <FieldError id="car-consent-err" message={errors.consent} />
      </div>

      <div className="pt-2">
        <SubmitButton
          isSubmitting={status === 'submitting'}
          label="Submit application"
          submittingLabel="Sending..."
        />
      </div>
    </form>
  );
}
