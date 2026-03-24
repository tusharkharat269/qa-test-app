import React, { useState } from 'react';

const COUNTRY_CODES = [
  { code: '+1', country: 'US/CA' },
  { code: '+44', country: 'UK' },
  { code: '+91', country: 'IN' },
  { code: '+61', country: 'AU' },
  { code: '+49', country: 'DE' },
  { code: '+33', country: 'FR' },
  { code: '+81', country: 'JP' },
  { code: '+86', country: 'CN' },
  { code: '+55', country: 'BR' },
  { code: '+27', country: 'ZA' },
  { code: '+971', country: 'AE' },
  { code: '+65', country: 'SG' },
  { code: '+60', country: 'MY' },
  { code: '+39', country: 'IT' },
  { code: '+34', country: 'ES' },
];

function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    countryCode: '+1',
    mobile: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const inputClass =
    'w-full rounded-lg border border-sand-300 bg-white px-4 py-2.5 text-sm text-carbon outline-none focus:border-carbon transition';

  return (
    <section
      id="contact-section"
      style={{ backgroundColor: '#f5f5f5' }}
      className="mx-auto w-full max-w-2xl rounded-2xl border border-sand-200 p-8 shadow-soft"
    >
      <h2 className="mb-2 text-3xl font-semibold text-carbon">Contact Us</h2>
      <p className="mb-6 text-sm text-carbon-70">
        We'd love to hear from you. Fill in the form and we'll get back to you shortly.
      </p>

      <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60">
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Jane Doe"
            value={form.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="jane@example.com"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        {/* Mobile Number with Country Code */}
        <div>
          <label htmlFor="contact-mobile" className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60">
            Mobile Number
          </label>
          <div id="mobile-field-group" className="flex gap-2">
            <select
              id="country-code-select"
              name="countryCode"
              value={form.countryCode}
              onChange={handleChange}
              aria-label="Country code"
              className="rounded-lg border border-sand-300 bg-white px-3 py-2.5 text-sm text-carbon outline-none focus:border-carbon transition"
            >
              {COUNTRY_CODES.map(({ code, country }) => (
                <option key={code} value={code}>
                  {code} ({country})
                </option>
              ))}
            </select>
            <input
              id="contact-mobile"
              name="mobile"
              type="tel"
              placeholder="9876543210"
              value={form.mobile}
              onChange={handleChange}
              className={`${inputClass} flex-1`}
              inputMode="numeric"
              pattern="[0-9]*"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="mb-1 block text-xs font-semibold uppercase tracking-[0.2em] text-carbon-60">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Your message..."
            value={form.message}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <button
          id="contact-submit"
          type="submit"
          className="w-full rounded-full bg-carbon px-6 py-3 text-sm font-semibold text-sand-50 transition hover:opacity-90"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

export default ContactPage;
