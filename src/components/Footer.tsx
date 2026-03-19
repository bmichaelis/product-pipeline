const serviceAreaCities = [
  'Lehi',
  'American Fork',
  'Pleasant Grove',
  'Orem',
  'Provo',
  'Springville',
  'Spanish Fork',
  'Mapleton',
  'Saratoga Springs',
  'Eagle Mountain',
]

export default function Footer() {
  return (
    <footer className="bg-primary-900 py-12">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Left: wordmark + tagline */}
          <div className="flex flex-col gap-3">
            <div className="text-[1.375rem] leading-none">
              <span className="font-normal text-white">Get</span>
              <span className="font-bold text-white">Salt</span>
              <span className="font-bold text-accent-500">Ease</span>
            </div>
            <p className="text-[1rem] leading-[1.65] text-primary-100">
              Soft water, handled. — GetSaltEase
            </p>
            <p className="text-[0.875rem] leading-[1.5] text-primary-200 mt-2 max-w-[22rem]">
              Local high school athletes come to your door, refill your water
              softener, and leave you with soft water — on a schedule.
            </p>
          </div>

          {/* Right: service area + contact */}
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-[0.875rem] leading-[1.4] font-semibold text-white uppercase tracking-wide mb-2">
                Service Area
              </h3>
              <p className="text-[0.875rem] leading-[1.5] text-primary-200">
                Proudly serving Utah County — Lehi, American Fork, Pleasant Grove,
                Orem, Provo, Springville, Spanish Fork, Mapleton, Saratoga Springs,
                and Eagle Mountain.
              </p>
            </div>
            <div>
              <h3 className="text-[0.875rem] leading-[1.4] font-semibold text-white uppercase tracking-wide mb-2">
                Contact
              </h3>
              <a
                href="mailto:hello@getsaltease.com"
                className="text-[0.875rem] text-primary-200 hover:text-white transition-colors duration-150"
              >
                hello@getsaltease.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-700 mt-8 pt-6">
          <p className="text-[0.875rem] leading-[1.5] text-primary-200 text-center">
            &copy; 2026 GetSaltEase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
