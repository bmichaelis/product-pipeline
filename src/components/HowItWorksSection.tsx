const steps = [
  {
    number: 1,
    title: 'Pick your plan',
    description:
      'Choose a quarterly subscription or schedule a one-time visit. Either way, we bring the salt and do the work.',
  },
  {
    number: 2,
    title: 'We show up',
    description:
      "A local student-athlete arrives at your home on schedule, carries the salt to your softener, and refills it. You don't lift a finger.",
  },
  {
    number: 3,
    title: "You're all set",
    description:
      "Your softener stays topped up and your water stays soft. We'll be back next quarter — or whenever you need us.",
  },
]

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-neutral-100 py-16 md:py-24">
      <div className="max-w-[70rem] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-[2.25rem] leading-[1.2] font-bold text-primary-900 mb-10 md:mb-14 text-center">
          Soft water, handled in 3 steps.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-lg p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.08),0_1px_2px_-1px_rgba(0,0,0,0.06)] flex flex-col gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-accent-500 text-white flex items-center justify-center font-bold text-lg shrink-0">
                {step.number}
              </div>
              <h3 className="text-[1.25rem] leading-[1.3] font-semibold text-neutral-900">
                {step.title}
              </h3>
              <p className="text-[1rem] leading-[1.65] text-neutral-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
