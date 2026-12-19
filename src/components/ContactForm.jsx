import React, { useEffect, useRef, useState } from 'react';

export default function ContactForm() {
  const dialog = useRef(null);
  const [status, setStatus] = useState('idle');
  const sending = status === 'sending';

  // On short screens the submission feedback can wrap below the button.
  useEffect(() => {
    const modal = dialog.current;
    if (modal.open && (status === 'sent' || status === 'error')) {
      modal.scrollTop = modal.scrollHeight;
    }
  }, [status]);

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

  function openContact(event) {
    event.currentTarget.focus({ preventScroll: true });
    if (status === 'sent') setStatus('idle');
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <React.Fragment>
      <button
        type="button"
        className="gw-cta gw-contact-open"
        aria-haspopup="dialog"
        onClick={openContact}
      >
        Get in touch
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <rect x="1.5" y="3.5" width="17" height="13" rx="2" />
          <path d="m2 5 8 6 8-6" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="gw-contact-dialog"
        aria-labelledby="contact-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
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
        <button
          type="button"
          className="gw-close"
          aria-label="Close contact form"
          onClick={() => dialog.current.close()}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M5 5l14 14M5 19L19 5" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </dialog>
    </React.Fragment>
  );
}
