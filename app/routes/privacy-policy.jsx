// Public privacy policy for the Shopify App Store listing.
// Served at /privacy-policy with no authentication so reviewers and merchants
// can open it directly. Keep the content in sync with what the app actually
// stores (prisma/schema.prisma) and deletes (webhooks.app.*.jsx).

const APP_NAME = "Smart Variants Pro";
const COMPANY = "Kaswebtech Solutions";
const CONTACT_EMAIL = "apps.kaswebtech@gmail.com";
const EFFECTIVE_DATE = "December 23, 2026";

export const meta = () => [
  { title: `Privacy Policy – ${APP_NAME}` },
  {
    name: "description",
    content: `How ${COMPANY} collects, uses and deletes data in the ${APP_NAME} Shopify app.`,
  },
];

const styles = `
  .pp {
    max-width: 760px;
    margin: 0 auto;
    padding: 48px 24px 72px;
    font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #1f2124;
    line-height: 1.65;
    font-size: 16px;
  }
  .pp h1 { font-size: 32px; line-height: 1.2; margin: 0 0 8px; }
  .pp h2 { font-size: 20px; margin: 36px 0 8px; }
  .pp p, .pp ul { margin: 0 0 14px; }
  .pp ul { padding-left: 22px; }
  .pp li { margin-bottom: 6px; }
  .pp a { color: #005bd3; }
  .pp .pp-date { color: #616161; margin-bottom: 28px; }
  .pp footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid #e3e3e3; color: #616161; font-size: 14px; }
`;

export default function PrivacyPolicy() {
  return (
    <main className="pp">
      {/* Static CSS string. Inject raw so SSR doesn't HTML-escape the quotes. */}
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <h1>Privacy Policy</h1>
      <p className="pp-date">Effective date: {EFFECTIVE_DATE}</p>

      <p>
        {APP_NAME} (“the App”) is built and operated by {COMPANY} (“we”,
        “us”, “our”). This policy explains what information the App collects
        when a merchant installs it on a Shopify store, how we use that
        information, and how it is deleted.
      </p>

      <h2>1. Information we collect</h2>
      <p>When you install and use the App, we store only what it needs to work:</p>
      <ul>
        <li>
          <strong>Store and access details:</strong> your shop’s myshopify.com
          domain and the access token Shopify issues when you install the App.
          The token lets the App call the Shopify API for your store. We do not
          store personal details of you or your staff.
        </li>
        <li>
          <strong>Widget settings:</strong> the preferences you choose for the
          storefront variant selector, such as layout, theme colour, option
          styles and content, which elements to show (price, availability,
          quantity, add-to-cart), and the add-to-cart button label.
        </li>
        <li>
          <strong>Per-product settings:</strong> variant display options and
          the price option for a product. These are saved as app metafields
          inside your own Shopify store, not on our servers.
        </li>
        <li>
          <strong>Store data accessed through Shopify:</strong> with the
          permissions you approve at install, the App reads and updates your
          products, variants, inventory, locations, publications and
          metaobjects. It does this only to create, edit and display product
          variants.
        </li>
      </ul>

      <h2>2. Customer (shopper) data</h2>
      <p>
        The App does not collect, store or process personal information about
        your customers. The storefront widget runs in the shopper’s browser
        using product data your theme already provides. It sets no cookies of
        its own, uses no tracking or analytics, and sends no shopper data to
        our servers.
      </p>

      <h2>3. How we use information</h2>
      <ul>
        <li>To provide the App’s features: building variants and showing the variant selector on your storefront.</li>
        <li>To save and apply your settings.</li>
        <li>To respond to support requests you send us.</li>
      </ul>
      <p>We do not sell your information or use it for advertising.</p>

      <h2>4. Billing</h2>
      <p>
        Paid plans are billed through Shopify’s Billing API and appear on your
        Shopify invoice. We never see or store your payment card details.
      </p>

      <h2>5. Sharing your information</h2>
      <p>We share information only with:</p>
      <ul>
        <li><strong>Shopify</strong>, to run the App on your store through the Shopify API.</li>
        <li><strong>Our hosting provider</strong>, which runs the servers and database the App uses.</li>
      </ul>
      <p>
        Apart from these, we disclose information only when the law requires it.
      </p>

      <h2>6. Data retention and deletion</h2>
      <ul>
        <li>When you uninstall the App, we delete your store’s access session straight away.</li>
        <li>
          About 48 hours after uninstall, Shopify sends a shop data erasure
          request. We then permanently delete everything we store for your
          store, including your widget settings.
        </li>
        <li>
          We respond to Shopify’s privacy webhooks for customer data requests
          and customer data erasure. Because the App stores no customer data,
          there is nothing to return or delete for these requests.
        </li>
      </ul>
      <p>
        Metafields saved in your Shopify store stay part of your store data,
        and you can remove them from your Shopify admin at any time.
      </p>

      <h2>7. Security</h2>
      <p>
        All traffic to and from the App uses HTTPS. Webhooks from Shopify are
        checked with HMAC signatures, and the App asks only for the Shopify
        permissions it needs to work.
      </p>

      <h2>8. Your rights</h2>
      <p>
        Depending on where you live, laws such as the GDPR or CCPA may give
        you the right to access, correct or delete your personal information,
        or to object to how it is used. To make a request, email us at the
        address below and we will respond within 30 days.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this policy from time to time, for example when we add
        features or when laws change. We will post the new version on this
        page and update the effective date above.
      </p>

      <h2>10. Contact us</h2>
      <p>
        For questions about this policy or your data, contact {COMPANY} at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <footer>
        © {new Date().getFullYear()} {COMPANY}. {APP_NAME}.
      </footer>
    </main>
  );
}
