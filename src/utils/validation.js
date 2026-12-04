const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,20}$/;

/**
 * Validates the enquiry form. Returns an object of field -> error message.
 * An empty object means the form is valid.
 */
export function validateEnquiry(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (digits, spaces, + and - only).';
  }

  if (!values.message.trim()) {
    errors.message = 'Please describe what you need.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Please give a little more detail (at least 10 characters).';
  } else if (values.message.trim().length > 1000) {
    errors.message = 'Please keep your message under 1000 characters.';
  }

  return errors;
}
