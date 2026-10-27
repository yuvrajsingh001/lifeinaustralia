import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import { AMAZON_ASSOCIATE_DISCLOSURE, SITE_NAME } from "@/lib/site";

export function DisclaimerBody() {
  return (
    <div className="space-y-4 text-base leading-relaxed">
      <p>
        {SITE_NAME} lists official and other public pages so you can read them yourself. It is general information.
        It is not migration advice, tax advice, financial product advice, or legal advice, and it does not consider
        your visa, income, or circumstances.
      </p>
      <p>
        Visa rules change. For advice about a visa application, use a registered migration agent. Check the person on
        the{" "}
        <ExternalLink
          href="https://portal.mara.gov.au/search-the-register-of-migration-agents/"
          className="text-primary underline decoration-primary/40 underline-offset-4"
        >
          OMARA register of migration agents
        </ExternalLink>
        . Someone who is not registered cannot lawfully give immigration assistance in Australia.
      </p>
      <p>
        Figures mentioned on {SITE_NAME}, such as student work hours, are there so you can recognise the right official
        page. If this site and that page ever disagree, follow the official page.
      </p>
    </div>
  );
}

export function DisclosureBody() {
  return (
    <div className="space-y-4 text-base leading-relaxed">
      <p>
        Some links are commercial. They are labelled Referral link. {SITE_NAME} may earn a commission if you use them,
        at no extra cost to you. Links to government and public sites are not paid placements.
      </p>
      <p>
        Financial-product links — accounts, money transfers, insurance, super, and similar — are switched off in the
        site configuration and are not shown. Paid promotion of a financial product can be a licensed activity, and
        this site does not hold that licence.
      </p>
      <p>{AMAZON_ASSOCIATE_DISCLOSURE}</p>
      <p>
        The Amazon link on this site does not yet include an Associate ID. When one is added to the URL, the sentence
        above still applies. Personal referral codes for Uber, Uber Eats, DoorDash, and banks are not stored in this
        project.
      </p>
      <p>
        Read the <Link href="/disclaimer" className="text-primary underline underline-offset-4">disclaimer</Link> before
        you treat any page here as advice.
      </p>
    </div>
  );
}

export function PrivacyBody() {
  return (
    <div className="space-y-4 text-base leading-relaxed">
      <p>
        This version of {SITE_NAME} has no accounts or contact form. Newsletter previews can be read without giving
        us your email. The site does not set analytics cookies or ask for your visa or tax file number.
      </p>
      <p>
        The site is hosted on Vercel. Like most hosts, Vercel receives technical request data, such as an IP address,
        so the page can be delivered. That processing is covered by Vercel’s own terms.
      </p>
      <p>
        We use Vercel Web Analytics to understand site visits and page views through aggregate statistics, including
        referring websites, device types and approximate locations. This analytics service does not use analytics
        cookies. Read <ExternalLink href="https://vercel.com/docs/analytics/privacy-policy" className="underline underline-offset-4">Vercel’s analytics privacy information</ExternalLink> for details.
      </p>
      <p>
        When newsletter subscriptions are available, the subscribe link opens a separate provider’s signup page.
        Details you enter there are handled by that provider under its own privacy notice. No email is collected by
        the preview page. Referral links do not give {SITE_NAME} your account at the other site.
      </p>
    </div>
  );
}
