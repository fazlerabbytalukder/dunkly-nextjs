'use client';
import { useState } from 'react';
import { contactForm as f } from '@/lib/content/contact';
import { formLabel, formInput, formTextarea, formSubmit, formSuccess } from '@/components/shared/form';

/** .contact_card — "send a note" form (UI only: shows .form_success on submit) */
export function ContactCard() {
  const [done, setDone] = useState(false);

  return (
    <div
      data-ix="contact_card"
      className="flex flex-col gap-y-5 rounded-card border-[2.5px] border-cocoa bg-cream p-10 shadow-cocoa-8 max-sm:px-[22px] max-sm:py-7"
    >
      <h2 className="font-display text-card font-normal leading-none">{f.title}</h2>
      <div className="w-full">
        {!done ? (
          <form
            name="wf-form-Contact"
            aria-label="Contact"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="flex flex-col"
          >
            <label htmlFor="contact-name" className={formLabel}>
              {f.name.label}
            </label>
            <input
              id="contact-name"
              className={formInput}
              maxLength={256}
              name="name"
              placeholder={f.name.placeholder}
              type="text"
              required
            />
            <label htmlFor="contact-email" className={formLabel}>
              {f.email.label}
            </label>
            <input
              id="contact-email"
              className={formInput}
              maxLength={256}
              name="email"
              placeholder={f.email.placeholder}
              type="email"
              required
            />
            <label htmlFor="contact-topic" className={formLabel}>
              {f.topic.label}
            </label>
            <select id="contact-topic" name="topic" className={formInput}>
              {f.topic.options.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <label htmlFor="contact-message" className={formLabel}>
              {f.message.label}
            </label>
            <textarea
              id="contact-message"
              required
              placeholder={f.message.placeholder}
              maxLength={5000}
              name="message"
              className={formTextarea}
            />
            <input type="submit" className={formSubmit} value={f.submit} />
          </form>
        ) : (
          <div className={formSuccess} role="status">
            <div>{f.success}</div>
          </div>
        )}
      </div>
    </div>
  );
}
