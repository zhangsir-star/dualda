import PolicyPage from '../components/PolicyPage'

const headingClassName = 'heading-serif text-3xl text-brown-900 md:text-4xl'
const listClassName = 'mt-5 list-disc space-y-3 pl-7 marker:text-gold-600'

export default function ReturnsExchangesPage() {
  return (
    <PolicyPage title="Returns & Exchanges">
      <section>
        <h2 className={headingClassName}>Quality Guarantee</h2>
        <p className="mt-5">We stand behind the craftsmanship of everything we make. Should your item arrive defective, damaged, or different from what was described, we take full responsibility for making it right.</p>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Reporting:</strong> Reach out to us within 14 days of delivery, along with photos documenting the issue.</li>
          <li><strong className="text-brown-900">Resolution:</strong> We'll promptly arrange a complimentary repair or replacement — getting it right is our priority.</li>
        </ul>
      </section>

      <section>
        <h2 className={headingClassName}>7-Day Return Policy</h2>
        <p className="mt-5">Your satisfaction matters to us. If you're not completely happy with your purchase, you're welcome to return it within 7 days of delivery.</p>
        <p className="mt-5">If the return is initiated by the customer, return shipping costs are the customer's responsibility and will vary depending on the carrier selected. If the item arrives damaged or incorrect due to an error on our end, you won't be charged for return shipping.</p>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Condition:</strong> Returned items must be unworn and in their original condition, with all security tags, diamond certificates (IGI), and packaging intact.</li>
        </ul>
      </section>

      <section>
        <h2 className={headingClassName}>Cancellations</h2>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Within 24 Hours:</strong> Cancellation requests submitted within 24 hours of order placement qualify for a full refund.</li>
          <li><strong className="text-brown-900">After 24 Hours:</strong> Our design team begins production immediately, so cancellations after this window can no longer be accepted, and deposits become non-refundable.</li>
        </ul>
      </section>

      <section>
        <h2 className={headingClassName}>Non-Returnable Items</h2>
        <p className="mt-5">The following items are considered Final Sale unless a verified quality issue is present:</p>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Personalized Pieces:</strong> Items featuring custom engraving (names, dates, etc.).</li>
          <li><strong className="text-brown-900">Fully Bespoke Orders:</strong> One-of-a-kind designs created outside our standard collection.</li>
          <li><strong className="text-brown-900">Sale Items:</strong> Any item marked as Final Sale.</li>
        </ul>
      </section>
    </PolicyPage>
  )
}
