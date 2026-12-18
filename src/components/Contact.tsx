import React, { useRef, useState } from 'react';
import { company, itServices, primaryServices } from '../data/site';

type Fields = { name: string; email: string; company: string; subject: string; message: string; budget: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: '', email: '', company: '', subject: '', message: '', budget: '' };

const budgetOptions = ['Under $10,000', '$10,000 - $25,000', '$25,000 - $50,000', '$50,000 - $100,000', '$100,000+'];

/**
 * Web3Forms access keys are public identifiers: they only allow a message to be sent to the inbox
 * registered with the key. Set VITE_WEB3FORMS_KEY to use a different inbox for staging.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '38104507-b75d-4747-bfcf-b62abb76e0b7';

const validate = (data: Fields): Errors => {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = 'Enter your full name.';
  if (!data.email.trim()) errors.email = 'Enter your business email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = 'Enter an email address in the format name@company.com.';
  if (!data.subject.trim()) errors.subject = 'Tell us which service or project this is about.';
  if (!data.message.trim()) errors.message = 'Add a short description of your project.';
  return errors;
};

const notes = [
  { title: 'Global Digital Solutions', text: 'Helping businesses build websites, software products, and digital solutions for local and international markets.' },
  { title: 'End-to-End Technology Expertise', text: 'Web development, CRM, SaaS, eCommerce, SEO, digital marketing, and business automation.' },
  { title: 'Project-Focused Consultation', text: 'Share your requirements and our team will help you identify the right technology and digital strategy for your project.' },
];

const Contact: React.FC<{ as?: 'h1' | 'h2' }> = ({ as: Heading = 'h2' }) => {
  const [data, setData] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  const page = Heading === 'h1';
  const Sub = page ? 'h2' : 'h3';

  const onChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    setSubmitError('');

    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const body = new FormData();
    body.append('access_key', ACCESS_KEY);
    body.append('name', data.name.trim());
    body.append('email', data.email.trim());
    body.append('company', data.company.trim() || 'Not specified');
    body.append('subject', data.subject.trim());
    body.append('message', data.message.trim());
    body.append('budget', data.budget || 'Not specified');
    body.append('from_name', 'PikFusion Contact Form');
    body.append('to_name', 'PikFusion Team');
    // Honeypot: people never see this box, so a ticked value marks the message as spam for Web3Forms.
    if (formRef.current?.querySelector<HTMLInputElement>('[name="botcheck"]')?.checked) body.append('botcheck', 'true');

    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body });
      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Form submission failed');
      setData(empty);
      setStatus('sent');
      window.setTimeout(() => sentRef.current?.focus(), 0);
    } catch {
      setStatus('idle');
      setSubmitError('Failed to send your message. Please try again or contact us directly by email.');
    }
  };

  const field = (name: keyof Fields) => ({
    id: `contact-${name}`,
    name,
    value: data[name],
    onChange,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: 'field',
  });
  const error = (name: keyof Fields) =>
    errors[name] && <p id={`contact-${name}-error`} className="mt-2 text-sm font-semibold text-[#B3261E]">{errors[name]}</p>;
  const label = 'mb-2 block font-semibold';

  return (
    <section id="contact" className="bg-white">
      <div className={`wrap ${page ? 'pb-section pt-12 lg:pt-16' : 'py-section'}`}>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Heading className={`lg:col-span-7 ${page ? 'text-h1' : 'text-h2'}`}>Let&rsquo;s Build Your Next Digital Solution</Heading>
          <p className="text-slate lg:col-span-5 lg:pl-10">
            Looking for a reliable web development company, SEO agency, custom software development partner, or digital
            solutions team? Talk to PikFusion about your website, web application, CRM, SaaS platform, eCommerce store, SEO
            strategy, or business automation requirements.
          </p>
        </div>

        <div className="mt-16 grid gap-x-16 gap-y-16 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Sub className="text-h3">Talk to Our Digital Solutions Team</Sub>
            <p className="mt-4 text-slate">
              Tell us about your business goals and technical requirements. Our team can help you plan and develop scalable web
              development, software, SEO, CRM, SaaS, eCommerce, and digital transformation solutions.
            </p>
            <dl className="mt-10 border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="font-semibold">Email Our Team</dt>
                {company.emails.map((email) => (
                  <dd key={email}><a href={`mailto:${email}`} className="inline-block break-all py-1 text-slate underline decoration-line underline-offset-4 hover:text-navy">{email}</a></dd>
                ))}
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-semibold">Speak With Us</dt>
                {company.phones.map((phone) => (
                  <dd key={phone.href}><a href={phone.href} className="inline-block py-1 text-slate underline decoration-line underline-offset-4 hover:text-navy">{phone.label}</a></dd>
                ))}
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-semibold">Business Hours</dt>
                {company.hours.map((line) => <dd key={line} className="py-1 text-slate">{line}</dd>)}
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-semibold">Office Address</dt>
                <dd className="py-1 text-slate">{company.address.full}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            {status === 'sent' ? (
              <div className="rounded border border-line bg-mist p-8 lg:p-12">
                <h3 ref={sentRef} tabIndex={-1} className="text-h3 outline-none">Thank You for Contacting PikFusion</h3>
                <p className="mt-4 max-w-xl text-slate">
                  Your project enquiry has been received. Our team will review your requirements and get back to you as soon as possible.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="link mt-6">Send another message</button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title">
                <Sub id="contact-form-title" className="text-h3">Tell Us About Your Project</Sub>
                <p className="mt-4 max-w-2xl text-slate">
                  Share your website, application, SEO, software, CRM, SaaS, eCommerce, or automation requirements and our team
                  will discuss the right solution for your business.
                </p>
                <p className="mt-3 text-sm text-slate">Fields marked * are required. Please do not include patient records or other health information.</p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={label}>Full Name *</label>
                    <input type="text" autoComplete="name" required maxLength={120} placeholder="Enter your full name" {...field('name')} />
                    {error('name')}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={label}>Business Email *</label>
                    <input type="email" autoComplete="email" required maxLength={200} placeholder="name@company.com" {...field('email')} />
                    {error('email')}
                  </div>
                  <div>
                    <label htmlFor="contact-company" className={label}>Company / Organization</label>
                    <input type="text" autoComplete="organization" maxLength={160} placeholder="Your company name" {...field('company')} />
                  </div>
                  <div>
                    <label htmlFor="contact-budget" className={label}>Estimated Project Budget</label>
                    <select {...field('budget')}>
                      <option value="">Select budget range</option>
                      {budgetOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="contact-subject" className={label}>Service or Project Requirement *</label>
                    <input type="text" list="contact-services" required maxLength={160} placeholder="Choose a service or type your own" {...field('subject')} />
                    <datalist id="contact-services">
                      {[...itServices, ...primaryServices.slice(1)].map((s) => <option key={s.path} value={s.name} />)}
                    </datalist>
                    {error('subject')}
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="contact-message" className={label}>Tell Us About Your Project *</label>
                    <textarea rows={6} required maxLength={5000} placeholder="Business goals, requirements, timeline, and any existing website or software" {...field('message')} />
                    {error('message')}
                  </div>
                </div>
                <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />

                <div role="alert">
                  {submitError && <p className="mt-6 border-l-4 border-[#B3261E] bg-[#FBECEB] p-4 font-semibold text-[#8C1D18]">{submitError}</p>}
                </div>
                <button type="submit" disabled={status === 'sending'} className="btn mt-8">
                  {status === 'sending' ? 'Sending Project Enquiry...' : 'Discuss Your Project'}
                </button>
              </form>
            )}
          </div>
        </div>

        <ul className="mt-20 grid gap-x-16 gap-y-10 border-t border-line pt-12 md:grid-cols-3">
          {notes.map((note) => (
            <li key={note.title}>
              <Sub className="text-lg font-semibold">{note.title}</Sub>
              <p className="mt-2 text-slate">{note.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
