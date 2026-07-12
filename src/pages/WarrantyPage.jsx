import PolicyPage from '../components/PolicyPage'

const headingClassName = 'heading-serif text-3xl text-brown-900 md:text-4xl'
const listClassName = 'mt-5 list-disc space-y-3 pl-7 marker:text-gold-600'

export default function WarrantyPage() {
  return (
    <PolicyPage title="Warranty">
      <p>At <strong className="text-brown-900">ALDA</strong>, we stand behind the quality and craftsmanship of our jewelry. We are proud to offer a complimentary lifetime warranty on your purchase, ensuring your piece remains as beautiful as the day you received it.</p>

      <section>
        <h2 className={headingClassName}>What Is Included — Lifetime Warranty</h2>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Complimentary Lifetime Professional Cleaning:</strong> We highly recommend that you clean and inspect your jewelry regularly. You are welcome to send your piece to us for professional cleaning at any time.</li>
          <li><strong className="text-brown-900">Complimentary Lifetime Inspections:</strong> Includes checking and tightening of loose stones and assessment of prongs to ensure your diamonds are secure.</li>
          <li><strong className="text-brown-900">Lifetime Side Stone Replacement:</strong> We offer complimentary replacement for side stones weighing <strong>0.10ct or less</strong> that are lost due to manufacturing defects or normal setting issues, for the <strong>lifetime</strong> of your Alda piece.</li>
        </ul>
      </section>

      <section>
        <h2 className={headingClassName}>What Is Not Covered</h2>
        <ul className={listClassName}>
          <li>Replacement of center stones or stones larger than 0.11ct.</li>
          <li>Rhodium Plating (maintenance) for white gold rings.</li>
          <li><strong className="text-brown-900">Damaged Jewelry due to improper care or accidental damage:</strong> This includes but is not limited to dents, bent rings, chipped stones, broken prongs due to impact or pressure, and heavy scratches from daily wear and tear.</li>
          <li>Lost or stolen pieces.</li>
          <li><strong className="text-brown-900">Third-Party Work:</strong> Any work performed on our pieces by other jewelers, including sizing, polishing, or repairs, <strong>will immediately void this warranty</strong>.</li>
        </ul>
      </section>

      <section>
        <h2 className={headingClassName}>Resizing &amp; Repairs</h2>
        <p className="mt-5">Jewelry is delicate by nature. If your piece needs a repair, please contact us first. Our team will evaluate your piece. If the issue is covered under warranty, such as a loose side stone, we will fix it for free. If it is due to accidental damage, such as a bent band, we will provide a quote for the repair cost.</p>
        <ul className={listClassName}>
          <li><strong className="text-brown-900">Shipping:</strong> Clients are responsible for all shipping charges to and from our office.</li>
          <li><strong className="text-brown-900">Sizing Fees:</strong> Fees vary depending on how many sizes your piece is increasing or decreasing. <strong>Note:</strong> We cannot resize full eternity bands.</li>
          <li><strong className="text-brown-900">International Clients:</strong> Those outside of the U.S. are responsible for import fees, customs charges, and shipping costs.</li>
          <li><strong className="text-brown-900">Important:</strong> Please ensure your shipment requires a <strong>signature on delivery</strong> and that your jewelry is <strong>carefully packed and padded</strong> for protection. We are not responsible for any damage that occurs in transit due to poor or insufficient packaging.</li>
          <li><strong className="text-brown-900">Address Changes:</strong> We are only responsible for shipping your package to the mailing address originally provided. If you choose to re-route or make changes to the delivery address after the package has shipped, we cannot be held liable for any issues, delays, or losses.</li>
          <li><strong className="text-brown-900">Next Steps:</strong> Once we receive your package, we’ll confirm its arrival, assess the piece, and update you on the status and timeframe.</li>
        </ul>
        <p className="mt-7">For questions regarding repairs and resizing, please contact our customer service specialists at <a href="mailto:hello@aldajewelry.com" className="text-gold-700 underline underline-offset-4 hover:text-gold-600">hello@aldajewelry.com</a>.</p>
      </section>
    </PolicyPage>
  )
}
