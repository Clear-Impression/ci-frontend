'use client';

import { useState, type FormEvent } from 'react';

type PartnerDetailsFormProps = {
  website: string;
  email: string;
  emailHref: string;
  description: string;
};

const fieldStyle =
  'block w-full rounded-lg border border-[#c9bfda] bg-white px-3 py-2.5 text-[#200b38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c3fb8]';
const actionStyle =
  'inline-flex min-h-11 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6c3fb8]';

export default function PartnerDetailsForm({
  website,
  email,
  emailHref,
  description,
}: PartnerDetailsFormProps) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copy(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied.`);
    } catch {
      setCopyStatus(
        `Couldn’t copy the ${label.toLowerCase()}. You can select and copy it above.`,
      );
    }
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('businessName') ?? '').trim();
    const website = String(fields.get('businessWebsite') ?? '').trim();
    const email = String(fields.get('contactEmail') ?? '').trim();
    const description = String(fields.get('description') ?? '').trim();
    const subject = encodeURIComponent('Local business partnership');
    const body = encodeURIComponent(
      `Hi Clear Impression,\r\n\r\nHere are our business details for a possible feature.\r\n\r\nBusiness name: ${name}\r\nWebsite: ${website}\r\nContact email: ${email}\r\nAbout the business: ${description}`,
    );

    // A mailto URL opens the visitor's email app outside Next.js routing.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `${emailHref}?subject=${subject}&body=${body}`;
  }

  return (
    <div className='mx-auto grid max-w-7xl items-start gap-10 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16'>
      <section
        aria-labelledby='share-heading'
        className='lg:pt-7'>
        <h2
          id='share-heading'
          className='text-2xl font-semibold tracking-tight'>
          Share our business details
        </h2>
        <p className='mt-3 max-w-prose leading-7 text-[#686170]'>
          Copy our link and a short description for your website or an email to
          a customer.
        </p>
        <div className='mt-6 border-y border-[#ded4eb] py-5'>
          <a
            href={website}
            className='wrap-break-word font-semibold text-[#542b94] underline decoration-[#6c3fb8]/40 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6c3fb8]'>
            {website.replace(/^https:\/\//, '').replace(/\/$/, '')}
          </a>
          <p className='mt-3 leading-7 text-[#200b38]'>{description}</p>
        </div>
        <div className='mt-5 flex flex-wrap gap-3'>
          <button
            type='button'
            onClick={() => copy(website, 'Website link')}
            className={`${actionStyle} bg-[#efb52b] hover:bg-[#f5c653]`}>
            Copy website link
          </button>
          <button
            type='button'
            onClick={() => copy(description, 'Description')}
            className={`${actionStyle} border border-[#c9bfda] bg-white hover:bg-[#eee6f8]`}>
            Copy description
          </button>
        </div>
        <p
          role='status'
          className='mt-2 min-h-6 text-sm text-[#542b94]'>
          {copyStatus}
        </p>
      </section>

      <section
        aria-labelledby='details-heading'
        className='rounded-2xl bg-white p-6 shadow-[0_12px_36px_rgba(32,11,56,0.08)] sm:p-8'>
        <h2
          id='details-heading'
          className='text-2xl font-semibold tracking-tight'>
          Tell us about your business
        </h2>
        <p className='mt-3 max-w-prose leading-7 text-[#686170]'>
          We’ll review the details before featuring any business. Your contact
          email is for follow-up.
        </p>
        <form
          action={emailHref}
          method='post'
          encType='text/plain'
          onSubmit={openDraft}
          className='mt-6 space-y-5'>
          <label className='block space-y-2 text-sm font-semibold'>
            <span>Business name</span>
            <input
              name='businessName'
              autoComplete='organization'
              required
              maxLength={100}
              className={fieldStyle}
            />
          </label>
          <label className='block space-y-2 text-sm font-semibold'>
            <span>Business website</span>
            <input
              name='businessWebsite'
              type='url'
              inputMode='url'
              autoComplete='url'
              placeholder='https://example.com'
              required
              maxLength={240}
              className={fieldStyle}
            />
          </label>
          <label className='block space-y-2 text-sm font-semibold'>
            <span>Contact email</span>
            <input
              name='contactEmail'
              type='email'
              autoComplete='email'
              required
              maxLength={160}
              className={fieldStyle}
            />
          </label>
          <label className='block space-y-2 text-sm font-semibold'>
            <span>What does your business do?</span>
            <textarea
              name='description'
              rows={3}
              required
              maxLength={300}
              className={fieldStyle}
            />
          </label>
          <button
            type='submit'
            aria-describedby='draft-help'
            className={`${actionStyle} bg-[#200b38] text-white hover:bg-[#432462]`}>
            Open email draft
          </button>
          <p
            id='draft-help'
            className='wrap-break-word text-sm leading-6 text-[#686170]'>
            Review and send the draft in your email app, or email the details to{' '}
            <a
              href={emailHref}
              className='text-[#542b94] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6c3fb8]'>
              {email}
            </a>
            .
          </p>
        </form>
      </section>
    </div>
  );
}
