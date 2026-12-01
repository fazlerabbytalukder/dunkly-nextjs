'use client';
import { useState } from 'react';
import { sgForm } from '@/lib/content/style-guide';
import { formInput, formLabel, formSubmit, formSuccess, formTextarea } from '@/components/shared/form';

// Webflow .w-input / .w-button leftovers the shared strings don't carry (line-height 1.42857, 8px / 9px vertical padding)
const input = `${formInput} py-2 leading-[1.42857]`;
const textarea = `${formTextarea} leading-[1.42857]`;
const submit = `${formSubmit} py-[9px]`;

/** .form_wrap.w-form > form.sg_form — UI-only demo; on submit the form is swapped for .form_success (Webflow behaviour). */
export function SgForm() {
  const [sent, setSent] = useState(false);
  const { name, email, message } = sgForm;

  return (
    <div className="w-full">
      {sent ? (
        <div className={formSuccess}>
          <div>{sgForm.success}</div>
        </div>
      ) : (
        <form
          name="wf-form-Style-Guide-Form"
          className="flex max-w-[560px] flex-col gap-2.5"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label htmlFor={name.name} className={formLabel}>
            {name.label}
          </label>
          <input id={name.name} className={input} maxLength={256} name={name.name} placeholder={name.placeholder} type="text" />
          <label htmlFor={email.name} className={formLabel}>
            {email.label}
          </label>
          <input id={email.name} className={input} maxLength={256} name={email.name} placeholder={email.placeholder} type="email" />
          <label htmlFor={message.name} className={formLabel}>
            {message.label}
          </label>
          <textarea
            id={message.name}
            className={textarea}
            maxLength={5000}
            name={message.name}
            placeholder={message.placeholder}
          />
          <input type="submit" className={submit} value={sgForm.submit} />
        </form>
      )}
    </div>
  );
}
