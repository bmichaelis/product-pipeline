export default function HeroSection() {
  return (
    <section id="hero" className="bg-white py-16 md:py-24">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 md:items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-6">
            <h1 className="text-[2.25rem] md:text-[3.5rem] leading-[1.1] font-bold text-primary-900">
              Never Haul Salt Again.
            </h1>
            <p className="text-[1.125rem] leading-[1.65] text-neutral-600">
              Local high school athletes come to your door, refill your water
              softener, and leave you with soft water — on a schedule. No
              lifting. No forgetting. No hassle.
            </p>
            <div>
              <a
                href="#get-started"
                className="inline-flex items-center justify-center px-8 py-4 w-full md:w-auto rounded-xl bg-primary-500 text-white font-semibold text-base transition-all duration-200 hover:bg-primary-600 hover:shadow-[0_6px_20px_0_rgba(43,108,176,0.45)] active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-[0_4px_14px_0_rgba(43,108,176,0.35)]"
              >
                Schedule My First Delivery
              </a>
            </div>
          </div>

          {/* Right: image placeholder */}
          <div className="order-last aspect-[4/3] rounded-lg bg-primary-50 shadow-[0_1px_3px_0_rgba(0,0,0,0.08),0_1px_2px_-1px_rgba(0,0,0,0.06)] flex items-center justify-center p-8 text-center">
            <p className="text-neutral-400 text-sm whitespace-pre-line">
              {`Hero image: student-athlete carrying salt bag\n1200 × 900px recommended, 4:3`}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
