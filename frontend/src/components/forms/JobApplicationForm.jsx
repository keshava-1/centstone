import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileUp } from 'lucide-react';
import {
  MAX_MESSAGE_LENGTH,
  focusFirstInvalidField,
  submitToSheets,
  validateConsent,
  validateEmail,
  validateName,
  validateNote,
  validatePhone,
  validateResumeFile,
} from '@/utils/formHelpers.js';
import {
  CharacterCounter,
  FieldError,
  FormStatusBanner,
  HoneypotField,
  SubmitButton,
  inputClassName,
} from './FormPrimitives.jsx';

const FIELD_ORDER = ['name', 'email', 'phone', 'resume', 'note', 'consent'];

const VALIDATORS = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  note: validateNote,
  consent: validateConsent,
};

const INITIAL_STATE = {
  name: '',
  email: '',
  phone: '',
  note: '',
  consent: false,
  botField: '',
};

export default function JobApplicationForm({ jobId, jobTitle }) {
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
        form: 'job-application',
        fields: {
          jobTitle,
          jobId,
          name: values.name,
          email: values.email,
          phone: values.phone,
          note: values.note,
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
          successTitle="Application submitted"
          successMessage={`Thank you for applying for ${jobTitle}. Your details and resume have been received.`}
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
      name="job-application"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-border rounded-xl p-6 sm:p-7 space-y-4 shadow-sm"
    >
      <input type="hidden" name="jobId" value={jobId} />
      <input type="hidden" name="jobTitle" value={jobTitle} />
      <HoneypotField value={values.botField} onChange={handleChange} />

      <div>
        <h2 className="text-xl font-bold text-ink-950">Apply for this role</h2>
        <p className="text-xs text-muted mt-1">PDF or DOCX resume (max 5 MB).</p>
      </div>

      <div className="rounded-lg bg-surface border border-border px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            Applying for
          </p>
          <p className="text-sm font-bold text-ink-950 truncate">{jobTitle}</p>
        </div>
      </div>

      {status === 'error' && (
        <FormStatusBanner status="error" errorMessage={errorMessage} />
      )}

      <div>
        <label htmlFor="job-app-name" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Full name <span className="text-accent">*</span>
        </label>
        <input
          id="job-app-name"
          name="name"
          type="text"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          maxLength={60}
          autoComplete="name"
          placeholder="Jordan Patel"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'job-app-name-err' : undefined}
          className={inputClassName(Boolean(errors.name))}
          required
        />
        <FieldError id="job-app-name-err" message={errors.name} />
      </div>

      <div>
        <label htmlFor="job-app-email" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Email <span className="text-accent">*</span>
        </label>
        <input
          id="job-app-email"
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
          aria-describedby={errors.email ? 'job-app-email-err' : undefined}
          className={inputClassName(Boolean(errors.email))}
          required
        />
        <FieldError id="job-app-email-err" message={errors.email} />
      </div>

      <div>
        <label htmlFor="job-app-phone" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Phone <span className="text-accent">*</span>
        </label>
        <input
          id="job-app-phone"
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
          aria-describedby={errors.phone ? 'job-app-phone-err' : undefined}
          className={inputClassName(Boolean(errors.phone))}
          required
        />
        <FieldError id="job-app-phone-err" message={errors.phone} />
      </div>

      <div>
        <label htmlFor="job-app-resume" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Resume (PDF or DOCX, max 5 MB) <span className="text-accent">*</span>
        </label>
        <div
          className={`rounded-lg border border-dashed p-4 bg-surface transition-colors ${
            errors.resume ? 'border-accent' : 'border-border'
          }`}
        >
          <input
            ref={fileInputRef}
            id="job-app-resume"
            name="resume"
            type="file"
            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={handleFileChange}
            onBlur={handleFileBlur}
            aria-invalid={Boolean(errors.resume)}
            aria-describedby={errors.resume ? 'job-app-resume-err' : undefined}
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
        <FieldError id="job-app-resume-err" message={errors.resume} />
      </div>

      <div>
        <label htmlFor="job-app-note" className="block text-xs font-semibold text-ink-950 mb-1.5">
          Short note (optional)
        </label>
        <textarea
          id="job-app-note"
          name="note"
          rows={3}
          maxLength={MAX_MESSAGE_LENGTH}
          value={values.note}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Availability, relevant licences, or anything you want to highlight..."
          aria-invalid={Boolean(errors.note)}
          aria-describedby={errors.note ? 'job-app-note-err' : undefined}
          className={inputClassName(Boolean(errors.note))}
        />
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <FieldError id="job-app-note-err" message={errors.note} />
          </div>
          <CharacterCounter count={values.note.trim().length} max={MAX_MESSAGE_LENGTH} />
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs text-ink-800 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'job-app-consent-err' : undefined}
            className="mt-0.5 h-4 w-4 rounded border-border accent-accent"
            required
          />
          <span>
            I agree to the{' '}
            <Link to="/privacy" className="text-accent font-semibold hover:underline">
              Privacy Notice
            </Link>{' '}
            and consent to my application being reviewed. <span className="text-accent">*</span>
          </span>
        </label>
        <FieldError id="job-app-consent-err" message={errors.consent} />
      </div>

      <div className="pt-1">
        <SubmitButton
          isSubmitting={status === 'submitting'}
          label="Submit application"
          submittingLabel="Sending..."
        />
      </div>
    </form>
  );
}
