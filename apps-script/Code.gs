const RESUME_FOLDER_NAME = 'Centstone Resumes';
const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];
const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const PERSONAL_EMAIL_DOMAINS = [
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
];

const FORM_CONFIG = {
  'employer-enquiry': {
    tabName: 'Employer Enquiries',
    requiresFile: false,
    headers: [
      'Submitted at',
      'Full name',
      'Company',
      'Work email',
      'Phone',
      'Industry',
      'Hiring type',
      'Number of roles',
      'Role details',
      'Consent',
    ],
    mapRow: (fields) => [
      new Date(),
      safeText(fields.name),
      safeText(fields.company),
      safeText(fields.email),
      forceText(fields.phone),
      safeText(fields.industry),
      safeText(fields.hiringType),
      safeText(fields.rolesCount),
      safeText(fields.message),
      fields.consent ? 'Yes' : 'No',
    ],
  },
  'talent-pool': {
    tabName: 'Talent Pool',
    requiresFile: true,
    headers: [
      'Submitted at',
      'Full name',
      'Email',
      'Phone',
      'Preferred role',
      'Industry',
      'Location',
      'Resume link',
      'Consent',
    ],
    mapRow: (fields, resumeUrl) => [
      new Date(),
      safeText(fields.name),
      safeText(fields.email),
      forceText(fields.phone),
      safeText(fields.preferredRole),
      safeText(fields.industry),
      safeText(fields.location),
      safeText(resumeUrl),
      fields.consent ? 'Yes' : 'No',
    ],
  },
  'job-application': {
    tabName: 'Job Applications',
    requiresFile: true,
    headers: [
      'Submitted at',
      'Job title',
      'Job ID',
      'Full name',
      'Email',
      'Phone',
      'Note',
      'Resume link',
      'Consent',
    ],
    mapRow: (fields, resumeUrl) => [
      new Date(),
      safeText(fields.jobTitle),
      safeText(fields.jobId),
      safeText(fields.name),
      safeText(fields.email),
      forceText(fields.phone),
      safeText(fields.note),
      safeText(resumeUrl),
      fields.consent ? 'Yes' : 'No',
    ],
  },
  'careers-application': {
    tabName: 'Careers',
    requiresFile: true,
    headers: [
      'Submitted at',
      'Role',
      'Full name',
      'Email',
      'Phone',
      'LinkedIn URL',
      'Message',
      'Resume link',
      'Consent',
    ],
    mapRow: (fields, resumeUrl) => [
      new Date(),
      safeText(fields.role),
      safeText(fields.name),
      safeText(fields.email),
      forceText(fields.phone),
      safeText(fields.linkedinUrl),
      safeText(fields.message),
      safeText(resumeUrl),
      fields.consent ? 'Yes' : 'No',
    ],
  },
  contact: {
    tabName: 'Contact Messages',
    requiresFile: false,
    headers: [
      'Submitted at',
      'Full name',
      'Email',
      'Phone',
      'I am a',
      'Message',
      'Consent',
    ],
    mapRow: (fields) => [
      new Date(),
      safeText(fields.name),
      safeText(fields.email),
      forceText(fields.phone),
      safeText(fields.userType),
      safeText(fields.message),
      fields.consent ? 'Yes' : 'No',
    ],
  },
};

function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(FORM_CONFIG).forEach((formKey) => {
    const cfg = FORM_CONFIG[formKey];
    getOrCreateTab(ss, cfg.tabName, cfg.headers);
  });
  getOrCreateFolder(RESUME_FOLDER_NAME);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Missing request body.' });
    }

    const payload = JSON.parse(e.postData.contents);
    const form = String(payload.form || '').trim();
    const fields = payload.fields && typeof payload.fields === 'object' ? payload.fields : {};
    const file = payload.file || null;

    const cfg = FORM_CONFIG[form];
    if (!cfg) {
      return jsonResponse({ ok: false, error: 'Unsupported form.' });
    }

    // Ignore honeypot spam silently
    if (String(fields['bot-field'] || '').trim() !== '') {
      return jsonResponse({ ok: true });
    }

    const email = String(fields.email || '').trim();
    if (!email || email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ ok: false, error: 'Enter a valid email address' });
    }
    if (form === 'employer-enquiry') {
      const domain = email.split('@')[1].toLowerCase();
      if (PERSONAL_EMAIL_DOMAINS.indexOf(domain) !== -1) {
        return jsonResponse({ ok: false, error: 'Please use your company email address' });
      }
    }

    if (!isValidPhone(fields.phone)) {
      return jsonResponse({
        ok: false,
        error: 'Enter a 10-digit number, or include your country code',
      });
    }

    let resumeUrl = '';
    if (cfg.requiresFile) {
      resumeUrl = saveResumeToDrive(file);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = getOrCreateTab(ss, cfg.tabName, cfg.headers);
    const row = cfg.mapRow(fields, resumeUrl);
    sheet.appendRow(row);
    sendNotification(cfg, row);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : 'Submission failed.',
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {
      // Ignore if lock was not acquired
    }
  }
}

function sendNotification(cfg, row) {
  try {
    const recipient = Session.getEffectiveUser().getEmail();
    if (!recipient) return;

    let replyTo = '';
    const lines = cfg.headers.map((header, index) => {
      const value = row[index] instanceof Date ? row[index].toISOString() : String(row[index] == null ? '' : row[index]);
      const lowerHeader = String(header).toLowerCase();
      if (!replyTo && (lowerHeader === 'email' || lowerHeader === 'work email')) {
        replyTo = value.replace(/^'/, '').trim();
      }
      return `${header}: ${value}`;
    });

    const options = {
      to: recipient,
      subject: `New ${cfg.tabName} submission`,
      body: lines.join('\n'),
    };
    if (replyTo) {
      options.replyTo = replyTo;
    }

    MailApp.sendEmail(options);
  } catch (_) {
    // Ignore email errors so a failed notification never fails the submission
  }
}

function testEmail() {
  const recipient = Session.getEffectiveUser().getEmail();
  MailApp.sendEmail({
    to: recipient,
    subject: 'Centstone Apps Script test email',
    body: 'Email notifications are configured and working.',
  });
}

function saveResumeToDrive(file) {
  if (!file || !file.name || !file.base64) {
    throw new Error('Resume file is required.');
  }

  const fileName = String(file.name).trim();
  const lowerName = fileName.toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const mimeType = String(file.type || '').trim();
  const hasValidMime = !mimeType || ALLOWED_MIME_TYPES.indexOf(mimeType) !== -1;

  if (!hasValidExt || !hasValidMime) {
    throw new Error('Only PDF or DOCX resumes are accepted.');
  }

  const bytes = Utilities.base64Decode(String(file.base64));
  if (!bytes || bytes.length <= 0 || bytes.length > MAX_RESUME_BYTES) {
    throw new Error('Resume must be between 1 byte and 5 MB.');
  }

  const resolvedMime =
    mimeType ||
    (lowerName.endsWith('.pdf')
      ? 'application/pdf'
      : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');

  const folder = getOrCreateFolder(RESUME_FOLDER_NAME);
  const blob = Utilities.newBlob(bytes, resolvedMime, fileName);
  const driveFile = folder.createFile(blob);
  driveFile.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return driveFile.getUrl();
}

function getOrCreateTab(ss, tabName, headers) {
  let sheet = ss.getSheetByName(tabName);
  if (!sheet) {
    sheet = ss.insertSheet(tabName);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getOrCreateFolder(name) {
  const folders = DriveApp.getFoldersByName(name);
  return folders.hasNext() ? folders.next() : DriveApp.createFolder(name);
}

function isValidPhone(value) {
  const trimmed = String(value == null ? '' : value).trim();
  if (!trimmed) return false;
  const cleaned = trimmed.replace(/[\s()-]/g, '');
  if (!/^\+?\d+$/.test(cleaned)) return false;

  const isRepeated = function (digits) {
    return /^(\d)\1+$/.test(digits);
  };

  if (cleaned.indexOf('+91') === 0) {
    const nat = cleaned.slice(3);
    return /^[6-9]\d{9}$/.test(nat) && !isRepeated(nat);
  }
  if (cleaned.indexOf('+1') === 0) {
    const nat = cleaned.slice(2);
    return /^[2-9]\d{2}[2-9]\d{6}$/.test(nat) && !isRepeated(nat);
  }
  if (cleaned.indexOf('+') === 0) {
    const intl = cleaned.slice(1);
    return /^[1-9]\d{7,14}$/.test(intl) && !isRepeated(intl);
  }

  if (cleaned.indexOf('0') === 0) return false;
  if (/^[6-9]\d{9}$/.test(cleaned) && !isRepeated(cleaned)) return true;
  if (/^[2-9]\d{2}[2-9]\d{6}$/.test(cleaned) && !isRepeated(cleaned)) return true;
  return false;
}

function safeText(value) {
  const str = String(value == null ? '' : value).trim();
  if (!str) return '';
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function forceText(value) {
  const str = String(value == null ? '' : value).trim();
  if (!str) return '';
  return "'" + str;
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
