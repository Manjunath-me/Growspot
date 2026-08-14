/**
 * STARTING DRAFT — not legally reviewed.
 *
 * Written for a services website whose only data collection is a contact form.
 * Have a lawyer review and adjust before collecting real customer data.
 */
import type { Metadata } from 'next';

import { Clause, ClauseList, LegalDoc } from '@/components/ui/LegalDoc';
import { CONTACT, SITE } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Privacy Policy — GrowSpot',
    description:
      'What GrowSpot collects through its contact form, why, who processes it, and how to request access or deletion.',
    path: '/privacy-policy/',
  }),
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDoc title="Privacy Policy" updated="15 August 2026">
      <Clause title="Who we are">
        <p>
          {SITE.name} is a digital growth company based in {CONTACT.addressLabelFull}. This
          policy explains what personal information we collect through this website, why we
          collect it, and what you can ask us to do with it.
        </p>
        <p>
          For any question about this policy or your data, contact us at{' '}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-medium text-emerald-600 underline underline-offset-4"
          >
            {CONTACT.email}
          </a>{' '}
          or {CONTACT.phone}.
        </p>
      </Clause>

      <Clause title="What we collect">
        <p>
          We only collect what you type into our contact form. There is no account system, and
          we do not ask for payment details anywhere on this site.
        </p>
        <ClauseList
          items={[
            'Your name and business name',
            'Your email address and phone number',
            'Your website URL, if you choose to provide it',
            'The business category you select',
            'The message you write describing what is not working',
          ]}
        />
      </Clause>

      <Clause title="Why we collect it">
        <p>
          To respond to your enquiry, assess whether GrowSpot is a suitable fit, and — if you go
          ahead — to scope and deliver the work. We do not sell your information, and we do not
          use it for unrelated marketing without your agreement.
        </p>
      </Clause>

      <Clause title="Who processes it">
        <p>Your enquiry passes through a small number of third parties:</p>
        <ClauseList
          items={[
            'Web3Forms — receives your contact form submission and forwards it to our inbox. If the form is running in its fallback mode, your email client sends the message directly to us and Web3Forms is not involved at all.',
            'Our email provider — stores the enquiry once it reaches our inbox.',
            'Our web host — serves this website and keeps standard server access logs, which may include IP addresses.',
          ]}
        />
        <p>
          Each of these processes data under its own privacy terms. We do not run any analytics
          or advertising trackers on this website.
        </p>
      </Clause>

      <Clause title="Cookies">
        <p>
          This website does not set cookies for advertising, analytics or tracking. Your browser
          may store standard technical data required to load the page, and this site makes no
          third-party requests except when you submit the contact form.
        </p>
      </Clause>

      <Clause title="How long we keep it">
        <p>
          We keep enquiries for as long as needed to respond and, where an engagement follows,
          for the duration of that engagement plus a reasonable period afterwards for our own
          records. You can ask us to delete yours sooner.
        </p>
      </Clause>

      <Clause title="Your rights">
        <p>You can ask us to:</p>
        <ClauseList
          items={[
            'Tell you what information we hold about you',
            'Correct anything that is inaccurate',
            'Delete your enquiry and related correspondence',
            'Stop contacting you',
          ]}
        />
        <p>
          Email{' '}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-medium text-emerald-600 underline underline-offset-4"
          >
            {CONTACT.email}
          </a>{' '}
          and we will action it. We do not charge for these requests.
        </p>
      </Clause>

      <Clause title="Client data during an engagement">
        <p>
          If you work with us, you keep ownership of your domains, website, ad accounts,
          analytics, creative files and lead data at all times. Any access we are granted is
          used only to deliver the agreed work, and is returned or revoked at handover.
        </p>
      </Clause>

      <Clause title="Changes to this policy">
        <p>
          If this policy changes, the updated version will be published on this page with a new
          date at the top.
        </p>
      </Clause>
    </LegalDoc>
  );
}
