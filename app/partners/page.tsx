import PartnerDetailsForm from '@/components/partners/PartnerDetailsForm';
import { company } from '@/data/company';
import { createPageMetadata } from '@/lib/seo';
import styles from './partners.module.css';

export const metadata = createPageMetadata({
  path: '/partners',
  title: 'Partner with Clear Impression',
  description: 'Share your local business details with Clear Impression and find a short description and website link you can share with your customers.',
});

export default function PartnersPage() {
  return (
    <main className='flex-1 bg-[#f7f4fb] text-[#200b38]'>
      <section className={`page-hero relative isolate overflow-hidden bg-[#200b38] text-white ${styles.hero}`} aria-labelledby='partners-heading'>
        <div className='mx-auto flex min-h-88 max-w-7xl flex-col justify-center px-6 py-10 sm:min-h-80 sm:px-8 sm:py-12'>
          <h1 id='partners-heading' className='max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl'>
            Partner with Clear Impression
          </h1>
          <p className='mt-6 max-w-2xl text-lg text-white/80'>
            Help your customers find local businesses you trust. Use the details below if you’d like to recommend us, and tell us about your business so we can review it for a possible feature.
          </p>
        </div>
      </section>

      <PartnerDetailsForm
        website={company.website}
        email={company.email}
        emailHref={company.emailHref}
        description='Clear Impression provides residential and commercial window cleaning across the Phoenix metro area.'
      />
    </main>
  );
}
