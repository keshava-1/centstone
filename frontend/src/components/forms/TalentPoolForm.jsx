import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileUp } from 'lucide-react';
import industries from '@/data/industries.json';
import {
  focusFirstInvalidField,
  submitToSheets,
  validateConsent,
  validateEmail,
  validateIndustry,
  validateLocation,
  validateName,
  validatePhone,
  validatePreferredRole,
  validateResumeFile,
} from '@/utils/formHelpers.js';
import {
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
  'preferredRole',
  'industry',
  'location',
  'resume',
  'consent',
];

const VALIDATORS = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  preferredRole: validatePreferredRole,
  industry: validateIndustry,
  location: validateLocation,
  consent: validateConsent,
};

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  preferredRole: '',
  industry: '',
  location: '',
  consent: false,
  botField: '',
};

export default function TalentPoolForm() {
  const [values, setValues] = useState(INITIAL_STATE);
  const [resumeFile, setResumeFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);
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
        form: 'talent-pool',
        fields: {
          name: values.name,
          email: values.email,
          phone: values.phone,
          preferredRole: values.preferredRole,
          industry: values.industry,
          location: values.location,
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
          successTitle="Resume received"
          successMessage="Thank you for sharing your resume. A Centstone recruiter will review your background and contact you when a matching client role opens."
        />
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-sm font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
        >
          Submit another resume
        </button>
      </div>
    );
  }

  return (
    <form
      name="talent-pool"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border rounded-xl p-6 sm:p-8 space-y-5 shadow-[var(--shadow-soft)]"
    >
      <HoneypotField value={values.botField} onChange={handleChange} />

      {status === 'error' && (
        <FormStatusBanner status="error" errorMessage={errorMessage} />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="tp-name" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Full name <span className="text-accent">*</span>
          </label>
          <input
            id="tp-name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={60}
            autoComplete="name"
            placeholder="Jordan Patel"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'tp-name-err' : undefined}
            className={inputClassName(Boolean(errors.name))}
            required
          />
          <FieldError id="tp-name-err" message={errors.name} />
        </div>

        <div>
          <label htmlFor="tp-email" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="tp-email"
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
            aria-describedby={errors.email ? 'tp-email-err' : undefined}
            className={inputClassName(Boolean(errors.email))}
            required
          />
          <FieldError id="tp-email-err" message={errors.email} />
        </div>

        <div>
          <label htmlFor="tp-phone" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Phone <span className="text-accent">*</span>
          </label>
          <input
            id="tp-phone"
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
            aria-describedby={errors.phone ? 'tp-phone-err' : undefined}
            className={inputClassName(Boolean(errors.phone))}
            required
          />
          <FieldError id="tp-phone-err" message={errors.phone} />
        </div>

        <div>
          <label htmlFor="tp-preferredRole" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Preferred role <span className="text-accent">*</span>
          </label>
          <input
            id="tp-preferredRole"
            name="preferredRole"
            type="text"
            value={values.preferredRole}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={80}
            autoComplete="organization-title"
            placeholder="e.g. Registered Nurse, Software Developer"
            aria-invalid={Boolean(errors.preferredRole)}
            aria-describedby={errors.preferredRole ? 'tp-preferredRole-err' : undefined}
            className={inputClassName(Boolean(errors.preferredRole))}
            required
          />
          <FieldError id="tp-preferredRole-err" message={errors.preferredRole} />
        </div>

        <div>
          <label htmlFor="tp-industry" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Industry <span className="text-accent">*</span>
          </label>
          <select
            id="tp-industry"
            name="industry"
            value={values.industry}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? 'tp-industry-err' : undefined}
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
          <FieldError id="tp-industry-err" message={errors.industry} />
        </div>

        <div>
          <label htmlFor="tp-location" className="block text-xs font-semibold text-ink-950 mb-1.5">
            Location <span className="text-accent">*</span>
          </label>
          <input
            id="tp-location"
            name="location"
            type="text"
            value={values.location}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={80}
            autoComplete="address-level2"
            placeholder="City, State or Remote"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'tp-location-err' : undefined}
            className={inputClassName(Boolean(errors.location))}
            required
          />
          <FieldError id="tp-location-err" message={errors.location} />
        </div>
      </div>

      <div>
        <label htmlFor="tp-resume" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Resume (PDF or DOCX, max 5 MB) <span className="text-accent">*</span>
        </label>
        <div
          className={`rounded-lg border border-dashed p-4 bg-surface transition-colors ${
            errors.resume ? 'border-accent' : 'border-border'
          }`}
        >
          <input
            ref={fileInputRef}
            id="tp-resume"
            name="resume"
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            onBlur={handleFileBlur}
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={errors.resume ? 'tp-resume-err' : undefined}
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
        <FieldError id="tp-resume-err" message={errors.resume} />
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
            aria-describedby={errors.consent ? 'tp-consent-err' : undefined}
            className="mt-1 h-4 w-4 rounded border-border accent-accent"
            required
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="text-accent font-semibold hover:underline">
              Privacy Notice
            </Link>{' '}
            and consent to Centstone reviewing my resume for client opportunities.{' '}
            <span className="text-accent">*</span>
          </span>
        </label>
        <FieldError id="tp-consent-err" message={errors.consent} />
      </div>

      <div className="pt-2">
        <SubmitButton
          isSubmitting={status === 'submitting'}
          label="Send your resume"
          submittingLabel="Sending..."
        />
      </div>
    </form>
  );
}
