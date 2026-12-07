import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: `Booking, payment, delivery and usage terms for ${siteConfig.name}.`,
  alternates: { canonical: '/terms' },
};

const { email, phoneDisplay } = siteConfig.contact;

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="7 December 2026"
      intro={
        <p>
          These terms apply to every booking with {siteConfig.name} (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;) and to your use of this website. By confirming a booking you
          agree to them. Where your written quotation or invoice says something different,
          the quotation or invoice applies.
        </p>
      }
      sections={[
        {
          heading: 'Bookings',
          body: (
            <p>
              A date is reserved only after we receive the advance payment stated in your
              quotation. Until then, the date remains open to other clients. Package
              contents are as listed on this website or in your quotation, and any changes
              must be agreed in writing (WhatsApp or email is fine).
            </p>
          ),
        },
        {
          heading: 'Payments',
          body: (
            <ul>
              <li>
                The advance amount and payment schedule are set out in your quotation.
              </li>
              <li>
                The balance must be paid in full before final delivery of albums, films
                and soft copies.
              </li>
              <li>
                Extra hours, additional events, travel outside our base area and
                accommodation for the crew are charged separately unless included in your
                package.
              </li>
            </ul>
          ),
        },
        {
          heading: 'Cancellations and date changes',
          body: (
            <p>
              The advance payment is non-refundable, as we turn away other bookings for
              your date. If you need to change your event date, let us know as early as
              possible: we will move your booking and advance to the new date if we are
              available. If we cannot cover your event for reasons within our control, we
              will refund all payments received for it.
            </p>
          ),
        },
        {
          heading: 'On the event day',
          body: (
            <ul>
              <li>
                Please share the schedule, venue details and a family point of contact
                before the event.
              </li>
              <li>
                Our team needs reasonable access to rituals and the stage. We are not
                responsible for shots missed because of venue restrictions, crowding,
                delays or guests blocking the view.
              </li>
              <li>
                Drone coverage depends on venue permission, local regulations and weather.
              </li>
              <li>For long events, please provide meals and water for the crew.</li>
            </ul>
          ),
        },
        {
          heading: 'Editing and delivery',
          body: (
            <>
              <p>
                We select and edit images and films in our own creative style. Delivery
                times depend on the package and season, and we will give you an estimate
                when you book. Albums are printed after you approve the design.
              </p>
              <p>
                Raw, unedited files are not part of our packages unless agreed in writing.
                Once soft copies are delivered, please keep your own backups.
              </p>
            </>
          ),
        },
        {
          heading: 'Copyright and usage',
          body: (
            <>
              <p>
                {siteConfig.name} owns the copyright in all photographs and films we
                create. You receive a personal licence to keep, print and share them with
                family and friends, and to post them on your own social media.
              </p>
              <p>
                Commercial use, such as advertising or selling the images, needs our
                written permission. We may use selected work in our portfolio and on
                social media, as explained in our <a href="/privacy">Privacy Policy</a>.
              </p>
            </>
          ),
        },
        {
          heading: 'Limitation of liability',
          body: (
            <p>
              We use professional equipment with backups. In the rare event of equipment
              failure, loss or damage beyond our reasonable control, our liability is
              limited to the amount you paid for the affected part of the service.
            </p>
          ),
        },
        {
          heading: 'Events beyond our control',
          body: (
            <p>
              We are not liable for delays or failure to perform caused by events outside
              our control, such as illness, accidents, extreme weather, natural disasters
              or government restrictions. In such cases we will do our best to arrange a
              replacement photographer or a new date.
            </p>
          ),
        },
        {
          heading: 'Use of this website',
          body: (
            <p>
              All images, videos and text on this website belong to {siteConfig.name} or
              its clients and may not be copied or reused without permission. Package
              details shown here are for information and may change without notice; your
              quotation is final.
            </p>
          ),
        },
        {
          heading: 'Governing law',
          body: (
            <p>
              These terms are governed by the laws of India. Any dispute will be subject
              to the courts of Tamil Nadu.
            </p>
          ),
        },
        {
          heading: 'Contact us',
          body: (
            <p>
              Questions about these terms? Email <a href={`mailto:${email}`}>{email}</a>{' '}
              or call / WhatsApp {phoneDisplay}.
            </p>
          ),
        },
      ]}
    />
  );
}
