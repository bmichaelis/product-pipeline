export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between">
        <a href="#hero" className="text-[1.375rem] leading-none no-underline">
          <span className="font-normal text-primary-900">Get</span>
          <span className="font-bold text-primary-900">Salt</span>
          <span className="font-bold text-accent-700">Ease</span>
        </a>
        <a
          href="#get-started"
          className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold text-base transition-all duration-200 hover:bg-primary-600 hover:shadow-[0_6px_20px_0_rgba(43,108,176,0.45)] active:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-[0_4px_14px_0_rgba(43,108,176,0.35)]"
        >
          Schedule My First Delivery
        </a>
      </div>
    </nav>
  )
}
