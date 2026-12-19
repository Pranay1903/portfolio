export interface Web3FormsConfig {
  endpoint: string;
  accessKey: string;
  isConfigured: boolean;
}

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  honeypot?: string;
}

export type ContactValidationErrors = Partial<Record<'name' | 'email' | 'message', string>>;

export interface ContactSubmissionResult {
  ok: boolean;
  status: 'success' | 'error' | 'unconfigured';
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getWeb3FormsConfig(
  env: Record<string, string | undefined> = import.meta.env as Record<string, string | undefined>,
): Web3FormsConfig {
  const accessKey = (env.VITE_WEB3FORMS_ACCESS_KEY ?? '').trim();
  return {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey,
    isConfigured: accessKey.length > 0 && !accessKey.includes('your_public_web3forms_access_key'),
  };
}

export function validateContactForm(values: ContactFormValues): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return errors;
}

export async function submitContactInquiry(
  values: ContactFormValues,
  config: Web3FormsConfig = getWeb3FormsConfig(),
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmissionResult> {
  if (values.honeypot && values.honeypot.trim().length > 0) {
    return {
      ok: false,
      status: 'error',
      message: 'Submission rejected by spam protection.',
    };
  }

  if (!config.isConfigured) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'VITE_WEB3FORMS_ACCESS_KEY is not configured yet. Please send an email directly using the address on the left.',
    };
  }

  try {
    const response = await fetchImpl(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: config.accessKey,
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        subject: `Portfolio inquiry from ${values.name.trim()}`,
      }),
    });

    if (!response.ok) {
      let detail = 'Web3Forms returned an unexpected error. Your message details were kept so you can retry.';
      try {
        const body = (await response.json()) as { message?: string };
        if (body?.message) {
          detail = body.message;
        }
      } catch {
        // Use fallback retryable error
      }
      return {
        ok: false,
        status: 'error',
        message: detail,
      };
    }

    try {
      const body = (await response.json()) as { success?: boolean; message?: string };
      if (body && body.success === false) {
        return {
          ok: false,
          status: 'error',
          message: body.message || 'Submission could not be accepted by Web3Forms.',
        };
      }
    } catch {
      // Treat 2xx without JSON error as accepted
    }

    return {
      ok: true,
      status: 'success',
      message: 'Your inquiry was submitted successfully.',
    };
  } catch {
    return {
      ok: false,
      status: 'error',
      message: 'Network request failed. Your message details have been preserved so you can retry.',
    };
  }
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export function resolvePublicAssetUrl(fileName: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedFile = fileName.startsWith('/') ? fileName.slice(1) : fileName;
  return `${normalizedBase}${normalizedFile}`;
}
