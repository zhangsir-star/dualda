import PolicyPage from '../components/PolicyPage'

const headingClassName = 'heading-serif text-3xl text-brown-900 md:text-4xl'

export default function ShippingPolicyPage() {
  return (
    <PolicyPage title="Shipping Policy">
      <section>
        <h2 className={headingClassName}>A. The time frame of an order delivery is divided into two parts</h2>
        <ul className="mt-5 list-disc space-y-3 pl-7 marker:text-gold-600">
          <li><strong className="text-brown-900">Processing time: 12–15 business days.</strong> <em>Note: Since every piece is individually handcrafted and set to order, please allow this time for production and quality inspection.</em></li>
          <li><strong className="text-brown-900">Shipping time: 3–7 Business Days.</strong> <em>Once your jewelry is ready, it is shipped via secure, expedited delivery.</em></li>
          <li>We’ll also keep you updated during the process, so you’ll know once your jewelry is ready to ship.</li>
        </ul>
      </section>
      <section>
        <h2 className={headingClassName}>B. Shipping methods</h2>
        <p className="mt-5">We use trusted, insured carriers including <strong className="text-brown-900">FedEx, UPS, and DHL</strong> to ensure your valuable jewelry arrives safely. For security, a signature is required upon delivery.</p>
      </section>
      <section>
        <h2 className={headingClassName}>C. Shipping fee</h2>
        <p className="mt-5">We are pleased to offer <strong className="text-brown-900">Complimentary (Free) Insured Shipping</strong> on all orders.</p>
      </section>
    </PolicyPage>
  )
}
