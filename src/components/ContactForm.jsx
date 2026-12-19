import React, { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  async function sendMessage(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const body = new URLSearchParams(new FormData(form));
    setStatus('sending');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: controller.signal,
      });
      // Some static hosts serve the homepage for an unhandled POST.
      if (!response.ok || (await response.text()).includes('react-app-root')) {
        throw new Error('Form submission was not confirmed');
      }
      form.reset();
      setStatus('sent');
    } catch (error) {
      setStatus('error');
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <form
      className="gw-contact"
      name="contact"
      method="post"
      action="/"
      aria-labelledby="contact-heading"
      onSubmit={sendMessage}
      onChange={() => status !== 'idle' && setStatus('idle')}
    >
      <h3 id="contact-heading">Get in touch</h3>
      <input type="hidden" name="form-name" value="contact" />
      <input hidden name="bot-field" autoComplete="off" tabIndex={-1} />
      <label>
        Name
        <input name="name" autoComplete="name" required pattern=".*\S.*" readOnly={sending} />
      </label>
      <label>
        Email
        <input type="email" name="email" autoComplete="email" required readOnly={sending} />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows="4"
          required
          readOnly={sending}
          onInput={({ target }) => target.setCustomValidity(target.value.trim() ? '' : 'Please enter a message.')}
        />
      </label>
      <div className="gw-send">
        <button className="gw-cta" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'}
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M2 10h15M10 3l7 7-7 7" stroke="currentColor" strokeWidth="1.8" fill="none" />
          </svg>
        </button>
        <p role="status">
          {status === 'sent' && 'Thanks! Your message was sent.'}
          {status === 'error' && 'Couldn’t confirm delivery. Please try again.'}
        </p>
      </div>
    </form>
  );
}
