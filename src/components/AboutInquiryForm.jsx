const fieldClassName = 'mt-2 h-11 w-full border border-brown-200 bg-white px-3 text-sm text-brown-900 outline-none transition-colors placeholder:text-brown-400 focus:border-brown-600'

export default function AboutInquiryForm({ diamondName = '', modal = false }) {
  return (
    <section
      id={modal ? undefined : 'inquiry-form'}
      className={modal
        ? 'bg-white px-5 py-8 md:px-8 md:py-9'
        : 'scroll-mt-24 border-t border-brown-200 bg-white px-6 py-16 md:px-12 md:py-24 lg:px-24'}
    >
      <div className="mx-auto max-w-6xl">
        <h2 className={modal
          ? 'pr-14 text-2xl font-light tracking-wide text-brown-900 md:text-3xl'
          : 'text-3xl font-light tracking-wide text-brown-900 md:text-4xl'}>
          Get Your Lab-Grown Diamond
        </h2>
        <p className="mt-3 text-sm text-brown-600 md:text-base">* Mandatory fields</p>
        {diamondName && (
          <p className="mt-4 border-l-2 border-gold-500 bg-cream-dark px-4 py-3 text-sm text-brown-700">
            Inquiry item: <strong className="font-medium text-brown-900">{diamondName}</strong>
          </p>
        )}

        <form className={modal ? 'mt-6' : 'mt-8'} onSubmit={(event) => event.preventDefault()} noValidate>
          {diamondName && <input type="hidden" name="diamond" value={diamondName} />}
          <div className={`grid gap-x-8 md:grid-cols-2 ${modal ? 'gap-y-4' : 'gap-y-5 lg:gap-x-12'}`}>
            <div className={modal ? 'space-y-4' : 'space-y-5'}>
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

            <div className={modal ? 'space-y-4' : 'space-y-5'}>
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
                  defaultValue={diamondName ? `I'm interested in ${diamondName}.` : ''}
                  required
                  className="mt-2 min-h-24 w-full resize-y border border-brown-200 bg-white px-3 py-3 text-sm text-brown-900 outline-none transition-colors placeholder:text-brown-400 focus:border-brown-600"
                />
              </label>
            </div>
          </div>

          <button type="submit" className={`btn-primary ${modal ? 'mt-6' : 'mt-8'}`}>
            Send Request
          </button>

        </form>
      </div>
    </section>
  )
}
