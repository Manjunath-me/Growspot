/**
 * STARTING DRAFT — not legally reviewed.
 *
 * General terms for a services website. Have a lawyer review and adjust before
 * relying on these commercially.
 */
import type { Metadata } from 'next';

import { Clause, ClauseList, LegalDoc } from '@/components/ui/LegalDoc';
import { CONTACT, SITE } from '@/content/site';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Terms of Service — GrowSpot',
    description:
      'The terms covering use of the GrowSpot website and the basis on which enquiries and engagements are handled.',
    path: '/terms/',
  }),
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalDoc title="Terms of Service" updated="15 August 2026">
      <Clause title="About these terms">
        <p>
          These terms cover your use of the {SITE.name} website. They are not the contract for
          any paid work — engagements are governed by a separate written scope and agreement
          signed by both parties.
        </p>
      </Clause>

      <Clause title="Using this website">
        <p>
          You may browse this site and submit an enquiry. Please do not attempt to disrupt the
          site, submit others’ personal information without their permission, or use the contact
          form to send unsolicited marketing.
        </p>
      </Clause>

      <Clause title="Enquiries are not a contract">
        <p>
          Submitting the contact form starts a conversation. It does not create an engagement,
          reserve capacity, or oblige either party to proceed. We may decline work — including
          where we judge that GrowSpot is not the right fit — and we will say so plainly.
        </p>
      </Clause>

      <Clause title="What we do not promise">
        <p>
          Nothing on this website is a guarantee of commercial results. Specifically, we do not
          promise:
        </p>
        <ClauseList
          items={[
            'Guaranteed leads, sales, search rankings, or return on ad spend',
            'Specific traffic, conversion or revenue figures',
            'Outcomes from third-party platforms whose algorithms, policies and pricing we do not control',
          ]}
        />
        <p>
          Where results are described anywhere on this site, they describe our method and what
          we measure — not a promised outcome.
        </p>
      </Clause>

      <Clause title="Intellectual property">
        <p>
          The {SITE.name} name, logo, written content and design on this website belong to{' '}
          {SITE.name}. Please do not reproduce them without permission.
        </p>
        <p>
          Ownership of work produced during a paid engagement is set out in that engagement’s
          agreement. Our standard position is that you own the deliverables and your accounts
          and data.
        </p>
      </Clause>

      <Clause title="Third-party links and services">
        <p>
          This site may link to third-party websites, and the contact form may be processed by a
          third-party form service. We are not responsible for the content, availability or
          practices of services we do not operate.
        </p>
      </Clause>

      <Clause title="Liability">
        <p>
          This website is provided as-is. To the extent permitted by law, {SITE.name} is not
          liable for loss arising from reliance on general information published here. Liability
          relating to paid work is addressed in the relevant engagement agreement.
        </p>
      </Clause>

      <Clause title="Governing law">
        <p>
          These terms are governed by the laws of India, and the courts of Bangalore, Karnataka
          have jurisdiction over any dispute relating to this website.
        </p>
      </Clause>

      <Clause title="Contact">
        <p>
          Questions about these terms:{' '}
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-medium text-emerald-600 underline underline-offset-4"
          >
            {CONTACT.email}
          </a>{' '}
          or {CONTACT.phone}.
        </p>
      </Clause>
    </LegalDoc>
  );
}
