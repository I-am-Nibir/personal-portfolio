import { useState } from 'react';
import { profile } from '../data/portfolio.js';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setSuccessMessage('');
  }

  function validate() {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Name is required.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) nextErrors.message = 'Message is required.';
    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage('');
      return;
    }
    // Demo form: there is no mail server behind this portfolio, so the
    // message is saved in the visitor's browser instead of being sent.
    const saved = JSON.parse(localStorage.getItem('portfolio-messages') || '[]');
    saved.push({ ...formData, savedAt: new Date().toISOString() });
    localStorage.setItem('portfolio-messages', JSON.stringify(saved));
    setFormData(initialForm);
    setSuccessMessage(
      'Thank you! Your message passed validation and was saved locally in this browser (demo form — please also reach me on GitHub).',
    );
  }

  const fields = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
    { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off' },
  ];

  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact</h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Get in touch</h3>
          <p>
            The fastest way to reach me and see my work is GitHub. You can also use
            the form — it validates your input and saves the message locally in your
            browser as a demo.
          </p>
          <p>
            <strong>GitHub:</strong>{' '}
            <a href={profile.github} target="_blank" rel="noreferrer">github.com/I-am-Nibir</a>
          </p>
          <p><strong>Role:</strong> {profile.title} ({profile.subtitle})</p>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {fields.map((field) => (
            <label key={field.name}>
              {field.label}
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                value={formData[field.name]}
                onChange={handleChange}
                aria-invalid={Boolean(errors[field.name])}
              />
              {errors[field.name] && <span className="field-error">{errors[field.name]}</span>}
            </label>
          ))}
          <label>
            Message
            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </label>
          <button type="submit" className="button primary">Send Message</button>
          {successMessage && (
            <p className="success-message" role="status">{successMessage}</p>
          )}
        </form>
      </div>
    </section>
  );
}
