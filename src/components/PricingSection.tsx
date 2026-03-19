export default function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-16 md:py-24">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[2.25rem] leading-[1.2] font-bold text-primary-900 mb-10 md:mb-14 text-center">
          Simple, honest pricing.
        </h2>

        <div className="grid grid-cols-1 max-w-2xl mx-auto md:grid-cols-2 gap-6 md:gap-8">
          {/* Card 1: Subscribe & Save */}
          <div className="relative border-2 border-primary-500 rounded-lg p-6 shadow-[0_4px_12px_0_rgba(0,0,0,0.10),0_2px_4px_-1px_rgba(0,0,0,0.06)] flex flex-col gap-5">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-100 text-accent-700 rounded-full px-4 py-1 text-sm font-semibold whitespace-nowrap">
              Most Popular
            </div>
            <div>
              <p className="text-[1.125rem] leading-[1.3] font-semibold text-neutral-900">
                Subscribe &amp; Save
              </p>
              <div className="mt-2">
                <span className="text-[2.5rem] leading-none font-bold text-primary-900">
                  $20
                </span>
                <span className="text-neutral-600 ml-1">/ quarter</span>
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                'One scheduled service visit per quarter',
                'We carry and load the salt',
                'Reminder before every visit',
                'No contract — cancel any time',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[1rem] leading-[1.65] text-neutral-700">
                  <span className="text-accent-500 mt-0.5 shrink-0">&#10003;</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#get-started"
              className="mt-auto inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold text-base transition-all duration-200 hover:bg-primary-600 hover:shadow-[0_6px_20px_0_rgba(43,108,176,0.45)] active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-[0_4px_14px_0_rgba(43,108,176,0.35)]"
            >
              Get Started
            </a>
          </div>

          {/* Card 2: One-Time Visit */}
          <div className="border border-neutral-200 rounded-lg p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.08),0_1px_2px_-1px_rgba(0,0,0,0.06)] flex flex-col gap-5">
            <div>
              <p className="text-[1.125rem] leading-[1.3] font-semibold text-neutral-900">
                One-Time Visit
              </p>
              <div className="mt-2">
                <span className="text-[2.5rem] leading-none font-bold text-primary-900">
                  $30
                </span>
                <span className="text-neutral-600 ml-1">/ visit</span>
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                'Schedule whenever you need a refill',
                'We carry and load the salt',
                'No commitment required',
              ].map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[1rem] leading-[1.65] text-neutral-700">
                  <span className="text-accent-500 mt-0.5 shrink-0">&#10003;</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#get-started"
              className="mt-auto inline-flex items-center justify-center px-6 py-3 rounded-xl border-2 border-primary-500 text-primary-500 font-semibold text-base transition-all duration-200 hover:bg-primary-50 active:bg-primary-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Schedule a Visit
            </a>
          </div>
        </div>

        {/* Salt bag note */}
        <div className="max-w-2xl mx-auto mt-8 text-center">
          <p className="text-[1rem] leading-[1.65] text-neutral-700 font-medium">
            Need salt? We bring it. Salt bags are $7 each, added to your service
            fee. No more Costco runs.
          </p>
          <p className="text-[1rem] leading-[1.65] text-neutral-500 mt-2">
            Less than most people spend hauling one bag home themselves — and you
            never have to do it again.
          </p>
        </div>
      </div>
    </section>
  )
}
