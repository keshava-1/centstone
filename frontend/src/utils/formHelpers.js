export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_MESSAGE_LENGTH = 1000;
export const MAX_SEARCH_LENGTH = 80;
export const MAX_CHATBOT_LENGTH = 200;

const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const NAME_PATTERN = /^[\p{L} .'-]+$/u;
const PHONE_CHARS_PATTERN = /^\+?\d+$/;

export const PERSONAL_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.in',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'msn.com',
  'icloud.com',
  'aol.com',
  'proton.me',
  'protonmail.com',
  'rediffmail.com',
  'zoho.com',
  'yandex.com',
  'mail.com',
]);

export function isValidEmail(value) {
  const trimmed = String(value ?? '').trim();
  return (
    trimmed.length > 0 &&
    trimmed.length <= 100 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  );
}

export function isValidPhone(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return false;
  const cleaned = trimmed.replace(/[\s()-]/g, '');
  if (!PHONE_CHARS_PATTERN.test(cleaned)) return false;

  const isRepeated = (digits) => /^(\d)\1+$/.test(digits);

  if (cleaned.startsWith('+91')) {
    const nat = cleaned.slice(3);
    return /^[6-9]\d{9}$/.test(nat) && !isRepeated(nat);
  }
  if (cleaned.startsWith('+1')) {
    const nat = cleaned.slice(2);
    return /^[2-9]\d{2}[2-9]\d{6}$/.test(nat) && !isRepeated(nat);
  }
  if (cleaned.startsWith('+')) {
    const intl = cleaned.slice(1);
    return /^[1-9]\d{7,14}$/.test(intl) && !isRepeated(intl);
  }

  if (cleaned.startsWith('0')) return false;
  if (/^[6-9]\d{9}$/.test(cleaned) && !isRepeated(cleaned)) return true;
  if (/^[2-9]\d{2}[2-9]\d{6}$/.test(cleaned) && !isRepeated(cleaned)) return true;
  return false;
}

export function validateName(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length < 2 || trimmed.length > 60 || !NAME_PATTERN.test(trimmed)) {
    return 'Enter your full name';
  }
  return '';
}

export function validateEmail(value) {
  return isValidEmail(value) ? '' : 'Enter a valid email address';
}

export function validateWorkEmail(value) {
  if (!isValidEmail(value)) {
    return 'Enter a valid email address';
  }
  const domain = String(value ?? '').trim().split('@')[1]?.toLowerCase() || '';
  if (PERSONAL_EMAIL_DOMAINS.has(domain)) {
    return 'Please use your company email address';
  }
  return '';
}

export function validatePhone(value) {
  return isValidPhone(value) ? '' : 'Enter a 10-digit number, or include your country code';
}

export function validateCompany(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length < 2 || trimmed.length > 100) {
    return 'Enter your company name';
  }
  return '';
}

export function validateIndustry(value) {
  return String(value ?? '').trim() ? '' : 'Select an industry';
}

export function validateHiringType(value) {
  return String(value ?? '').trim() ? '' : 'Select a hiring type';
}

export function validateRolesCount(value) {
  const trimmed = String(value ?? '').trim();
  if (!/^\d+$/.test(trimmed)) {
    return 'Enter a number from 1 to 500';
  }
  const num = Number(trimmed);
  if (num < 1 || num > 500) {
    return 'Enter a number from 1 to 500';
  }
  return '';
}

export function validatePreferredRole(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length < 2 || trimmed.length > 80) {
    return 'Enter your preferred role';
  }
  return '';
}

export function validateLocation(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length < 2 || trimmed.length > 80) {
    return 'Enter a location';
  }
  return '';
}

export function validateUserType(value) {
  return String(value ?? '').trim() ? '' : 'Select employer or job seeker';
}

export function validateRole(value) {
  return String(value ?? '').trim() ? '' : 'Select a role';
}

export function validateLinkedInUrl(value) {
  const trimmed = String(value ?? '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    const validHost = host === 'linkedin.com' || host === 'www.linkedin.com';
    if (parsed.protocol === 'https:' && validHost && parsed.pathname.length > 1) {
      return '';
    }
  } catch {
    // invalid URL
  }
  return 'Enter a valid LinkedIn profile link';
}

export function validateMessage(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length < 10) {
    return 'Write at least 10 characters';
  }
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return 'Keep it under 1000 characters';
  }
  return '';
}

export function validateNote(value) {
  const trimmed = String(value ?? '').trim();
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return 'Keep it under 1000 characters';
  }
  return '';
}

export function validateResumeFile(fileOrList) {
  if (!fileOrList) {
    return 'Upload a PDF or DOCX up to 5 MB';
  }
  if (typeof FileList !== 'undefined' && fileOrList instanceof FileList) {
    if (fileOrList.length !== 1) {
      return 'Upload a PDF or DOCX up to 5 MB';
    }
    fileOrList = fileOrList[0];
  } else if (Array.isArray(fileOrList)) {
    if (fileOrList.length !== 1) {
      return 'Upload a PDF or DOCX up to 5 MB';
    }
    fileOrList = fileOrList[0];
  }

  const file = fileOrList;
  if (!file || typeof file.name !== 'string') {
    return 'Upload a PDF or DOCX up to 5 MB';
  }
  const lowerName = file.name.toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasValidMime = !file.type || ALLOWED_MIME_TYPES.includes(file.type);
  if (!hasValidExt || !hasValidMime) {
    return 'Upload a PDF or DOCX up to 5 MB';
  }
  if (file.size <= 0 || file.size > MAX_RESUME_BYTES) {
    return 'Upload a PDF or DOCX up to 5 MB';
  }
  return '';
}

export function validateConsent(checked) {
  return checked ? '' : 'Please accept to continue';
}

export function focusFirstInvalidField(formElement, fieldOrder, errors) {
  if (!formElement) return;
  const firstKey = fieldOrder.find((key) => Boolean(errors[key]));
  if (!firstKey) return;
  const target = formElement.elements?.namedItem?.(firstKey);
  if (target && typeof target.focus === 'function') {
    target.focus();
  }
}

export function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

export async function submitToSheets({ form, fields, file }) {
  const url = import.meta.env.VITE_SHEETS_URL;
  if (!url) {
    throw new Error('Submission endpoint is not configured (VITE_SHEETS_URL).');
  }

  const payload = { form, fields };
  if (file) {
    const base64 = await readFileAsBase64(file);
    payload.file = {
      name: file.name,
      type: file.type || 'application/octet-stream',
      base64,
    };
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Submission failed (status ${response.status}).`);
  }

  const data = await response.json();
  if (!data || data.ok !== true) {
    throw new Error(data?.error || 'Submission failed. Please try again.');
  }

  return data;
}
