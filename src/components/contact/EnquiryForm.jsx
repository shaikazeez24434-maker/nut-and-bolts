import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import Button from '../common/Button.jsx';
import { products } from '../../data/products.js';
import { siteConfig } from '../../config/site.js';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';
import { validateEnquiry } from '../../utils/validation.js';

const emptyValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  product: '',
  quantity: '',
  message: '',
  website: '', // honeypot: hidden from people, filled by bots
};

const inputBase =
  'w-full rounded-lg border bg-ink/70 px-4 py-3.5 text-white placeholder:text-silver/35 transition-colors focus:outline-none focus:ring-2 focus:ring-fire/30';

function Field({ label, id, error, required, children, hint }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-silver">
        {label}
        {required && <span className="ml-1 text-fire" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-silver/50">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 text-sm text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Enquiry form with client-side validation.
 * `selectedProduct` pre-fills the product field when the user clicks "Enquire".
 */
export default function EnquiryForm({ selectedProduct }) {
  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (selectedProduct) {
      setValues((v) => ({ ...v, product: selectedProduct.id }));
      setErrors((e) => ({ ...e, product: undefined }));
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }));
  };

  const productName = (id) => products.find((p) => p.id === id)?.name ?? 'General enquiry';

  const buildSummary = () =>
    [
      'Enquiry from website',
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.company && `Company: ${values.company}`,
      `Product: ${values.product ? productName(values.product) : 'General enquiry'}`,
      values.quantity && `Quantity / size: ${values.quantity}`,
      `Message: ${values.message}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    // Honeypot: pretend success for bots without doing anything
    if (values.website) {
      setStatus('success');
      return;
    }

    const validation = validateEnquiry(values);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      const firstField = Object.keys(validation)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setStatus('sending');
    try {
      if (siteConfig.enquiryEndpoint) {
        const res = await fetch(siteConfig.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...values,
            product: productName(values.product),
            source: 'website',
          }),
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      } else {
        // Demo mode: no backend configured, so nothing is transmitted.
        await new Promise((resolve) => setTimeout(resolve, 700));
      }
      setStatus('success');
    } catch (err) {
      setServerError('We could not send your enquiry. Please try again or contact us on WhatsApp.');
      setStatus('error');
    }
  };

  const reset = () => {
    setValues(emptyValues);
    setErrors({});
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-5 py-10 text-center" role="status">
        <CheckCircle2 className="h-16 w-16 text-fire" aria-hidden="true" />
        <h3 className="font-display text-3xl font-bold text-white uppercase">Enquiry received</h3>
        <p className="max-w-md text-silver/75">
          Thank you, {values.name || 'there'}. Our team will reply within one working day.
          {!siteConfig.enquiryEndpoint && (
            <span className="mt-3 block text-xs text-silver/50">
              Demo mode: no enquiry backend is configured yet (see src/config/site.js). Nothing was sent.
            </span>
          )}
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <Button href={buildWhatsAppLink(buildSummary())} variant="whatsapp" icon={MessageCircle}>
            Continue on WhatsApp
          </Button>
          <Button variant="outline" onClick={reset}>
            Send another enquiry
          </Button>
        </div>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6" aria-label="Enquiry form">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" id="name" required error={errors.name}>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={handleChange}
            autoComplete="name"
            placeholder="Jane Smith"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={`${inputBase} ${errors.name ? 'border-red-400/70' : 'border-white/10 focus:border-fire'}`}
          />
        </Field>

        <Field label="Email address" id="email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={`${inputBase} ${errors.email ? 'border-red-400/70' : 'border-white/10 focus:border-fire'}`}
          />
        </Field>

        <Field label="Phone number" id="phone" error={errors.phone} hint="Optional">
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            autoComplete="tel"
            placeholder="+00 000 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
            className={`${inputBase} ${errors.phone ? 'border-red-400/70' : 'border-white/10 focus:border-fire'}`}
          />
        </Field>

        <Field label="Company" id="company" hint="Optional">
          <input
            id="company"
            name="company"
            value={values.company}
            onChange={handleChange}
            autoComplete="organization"
            placeholder="Company name"
            className={`${inputBase} border-white/10 focus:border-fire`}
          />
        </Field>

        <Field label="Product of interest" id="product" hint="Optional">
          <select
            id="product"
            name="product"
            value={values.product}
            onChange={handleChange}
            className={`${inputBase} appearance-none border-white/10 focus:border-fire`}
          >
            <option value="">General enquiry</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Quantity / size" id="quantity" hint="e.g. 500 pcs, M8 x 40">
          <input
            id="quantity"
            name="quantity"
            value={values.quantity}
            onChange={handleChange}
            placeholder="Quantity and size"
            className={`${inputBase} border-white/10 focus:border-fire`}
          />
        </Field>
      </div>

      <Field label="Message" id="message" required error={errors.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Tell us what you need, the standard or grade, delivery location and timing."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={`${inputBase} resize-y ${errors.message ? 'border-red-400/70' : 'border-white/10 focus:border-fire'}`}
        />
      </Field>

      {/* Honeypot field for bots — hidden from people and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
      </div>

      {status === 'error' && (
        <p role="alert" className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-silver/50">Fields marked <span className="text-fire">*</span> are required.</p>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-center justify-center gap-2 rounded-md bg-fire px-8 py-4 font-display text-base font-bold tracking-wider text-ink uppercase transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_12px_40px_-10px_rgba(255,106,19,0.7)] disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send Enquiry
              <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
