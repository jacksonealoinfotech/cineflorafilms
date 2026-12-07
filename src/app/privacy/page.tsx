import type { Metadata } from 'next';
import { LegalPage } from '@/components/layout/LegalPage';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  alternates: { canonical: '/privacy' },
};

const { email, phoneDisplay } = siteConfig.contact;

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      updated="7 December 2026"
      intro={
        <p>
          {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy.
          This policy explains what information we collect when you visit this website or
          book us, how we use it, and the choices you have.
        </p>
      }
      sections={[
        {
          heading: 'Information we collect',
          body: (
            <>
              <p>
                We only collect what we need to respond to you and deliver your shoot:
              </p>
              <ul>
                <li>
                  <strong>Enquiry details</strong>: your name, phone number, occasion,
                  event date and message, when you send an enquiry through WhatsApp, email
                  or phone.
                </li>
                <li>
                  <strong>Booking details</strong>: event venues, schedules, family
                  contacts and billing information needed to plan and invoice your event.
                </li>
                <li>
                  <strong>Photographs and video</strong> of you, your family and guests
                  that we capture during the event.
                </li>
              </ul>
              <p>
                The enquiry form on this website does not store your details on our
                servers. It opens WhatsApp with your message pre-filled, and nothing is
                sent until you press send.
              </p>
            </>
          ),
        },
        {
          heading: 'How we use your information',
          body: (
            <ul>
              <li>To reply to your enquiry and share package details and quotations.</li>
              <li>
                To plan, shoot, edit and deliver your photographs, films and albums.
              </li>
              <li>To send invoices, payment reminders and delivery updates.</li>
              <li>To meet legal, tax and accounting obligations.</li>
            </ul>
          ),
        },
        {
          heading: 'Your photographs in our portfolio',
          body: (
            <p>
              We may feature selected images or clips from your event on this website,
              Instagram, YouTube and other studio channels. If you would prefer your event
              not to be shared publicly, tell us before or after your booking and we will
              respect that. You can also ask us to remove anything already published.
            </p>
          ),
        },
        {
          heading: 'Sharing your information',
          body: (
            <>
              <p>
                We do not sell or rent your personal information. We share it only with:
              </p>
              <ul>
                <li>
                  Trusted partners who help deliver your order, such as album printers and
                  frame makers, and only what they need for the job.
                </li>
                <li>
                  Service providers we use to run the studio, such as WhatsApp, Google
                  (Gmail and Drive for delivering soft copies) and our website host.
                </li>
                <li>Authorities, where the law requires it.</li>
              </ul>
            </>
          ),
        },
        {
          heading: 'Cookies and third-party content',
          body: (
            <p>
              This website does not use advertising or analytics cookies. The Instagram
              section loads images from Instagram, and links to WhatsApp, Instagram and
              YouTube take you to those services, which have their own privacy policies.
              Our hosting provider may keep basic server logs, such as IP address and
              browser type, for security and performance.
            </p>
          ),
        },
        {
          heading: 'How long we keep it',
          body: (
            <p>
              We keep enquiry conversations for as long as they are useful for your
              booking. We keep a copy of your final photographs and films for a reasonable
              period after delivery so we can help if you lose your copy, but we do not
              guarantee permanent storage, so please back up your files. Billing records
              are kept for as long as tax law requires.
            </p>
          ),
        },
        {
          heading: 'Your rights',
          body: (
            <p>
              You can ask us to show you, correct or delete the personal information we
              hold about you, or to stop using your images in our portfolio. We will
              respond within a reasonable time, subject to any records we must keep by
              law.
            </p>
          ),
        },
        {
          heading: 'Security',
          body: (
            <p>
              We take reasonable care to protect your information and files, but no method
              of storage or transmission over the internet is completely secure.
            </p>
          ),
        },
        {
          heading: 'Changes to this policy',
          body: (
            <p>
              We may update this policy from time to time. The latest version will always
              be on this page, with the date at the top.
            </p>
          ),
        },
        {
          heading: 'Contact us',
          body: (
            <p>
              For any privacy question or request, email{' '}
              <a href={`mailto:${email}`}>{email}</a> or call / WhatsApp {phoneDisplay}.
            </p>
          ),
        },
      ]}
    />
  );
}
