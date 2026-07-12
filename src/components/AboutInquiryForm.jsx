import { useState } from 'react'

const fieldClassName = 'mt-2 h-11 w-full border border-brown-200 bg-white px-3 text-sm text-brown-900 outline-none transition-colors placeholder:text-brown-400 focus:border-brown-600'

export default function AboutInquiryForm() {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!event.currentTarget.checkValidity()) {
      event.currentTarget.reportValidity()
      return
    }

    setStatus('Sent.')
    event.currentTarget.reset()
  }

  return (
    <section id="inquiry-form" className="scroll-mt-24 border-t border-brown-200 bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-light tracking-wide text-brown-900 md:text-4xl">
          Get Your Lab-Grown Diamond
        </h2>
        <p className="mt-3 text-sm text-brown-600 md:text-base">* Mandatory fields</p>

        <form className="mt-8" onSubmit={handleSubmit} noValidate>
          <div className="grid gap-x-10 gap-y-5 md:grid-cols-2 lg:gap-x-12">
            <div className="space-y-5">
              <label className="block text-sm text-brown-800 md:text-base">
                Full name and surname *
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full name and surname"
                  autoComplete="name"
                  required
                  className={fieldClassName}
                />
              </label>

              <label className="block text-sm text-brown-800 md:text-base">
                Email *
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  autoComplete="email"
                  required
                  className={fieldClassName}
                />
              </label>

              <label className="block text-sm text-brown-800 md:text-base">
                Telephone number *
                <input
                  type="tel"
                  name="telephone"
                  placeholder="Telephone number"
                  autoComplete="tel"
                  required
                  className={fieldClassName}
                />
              </label>
            </div>

            <div className="space-y-5">
              <label className="block text-sm text-brown-800 md:text-base">
                Country
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  autoComplete="country-name"
                  className={fieldClassName}
                />
              </label>

              <label className="block text-sm text-brown-800 md:text-base">
                Company
                <input
                  type="text"
                  name="company"
                  placeholder="Company"
                  autoComplete="organization"
                  className={fieldClassName}
                />
              </label>

              <label className="block text-sm text-brown-800 md:text-base">
                Message *
                <textarea
                  name="message"
                  placeholder="Message"
                  required
                  className="mt-2 min-h-24 w-full resize-y border border-brown-200 bg-white px-3 py-3 text-sm text-brown-900 outline-none transition-colors placeholder:text-brown-400 focus:border-brown-600"
                />
              </label>
            </div>
          </div>

          <button type="submit" className="btn-primary mt-8">
            Send Request
          </button>

          {status && (
            <p className="mt-5 border-l-2 border-gold-500 bg-cream-dark px-4 py-3 text-sm text-brown-700" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
