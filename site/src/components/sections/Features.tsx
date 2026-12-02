import {
  AdjustmentsHorizontalIcon,
  ArrowUpTrayIcon,
  ClockIcon,
  DocumentDuplicateIcon,
  RectangleGroupIcon,
  CircleStackIcon,
} from '@heroicons/react/24/outline';

const featuresItems = [
  {
    title: 'Record real traffic',
    description: 'Turn any captured response into a rule in one click.',
    icon: CircleStackIcon,
    color: 'text-[#c08afa]',
    iconBackground: 'bg-[#a855f7]/15',
  },
  {
    title: 'Status, headers, body',
    description: 'Full control of the response, not just the payload.',
    icon: AdjustmentsHorizontalIcon,
    color: 'text-[#8cf2b4]',
    iconBackground: 'bg-[#8cf2b4]/12',
  },
  {
    title: 'Response delay',
    description: 'Test spinners, skeletons, and timeouts.',
    icon: ClockIcon,
    color: 'text-[#f5c38b]',
    iconBackground: 'bg-[#f5b97b]/12',
  },
  {
    title: 'Scenarios',
    description: 'Group rules and switch states at once.',
    icon: RectangleGroupIcon,
    color: 'text-[#c08afa]',
    iconBackground: 'bg-[#a855f7]/15',
  },
  {
    title: 'Import & export',
    description: 'Share a rule file with QA or a teammate.',
    icon: ArrowUpTrayIcon,
    color: 'text-[#8cf2b4]',
    iconBackground: 'bg-[#8cf2b4]/12',
  },
  {
    title: 'Duplicate rules',
    description: 'Clone a rule to try a 200, then a 500.',
    icon: DocumentDuplicateIcon,
    color: 'text-[#f5c38b]',
    iconBackground: 'bg-[#f5b97b]/12',
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="scroll-mt-20 border-y border-white/08 bg-[#0b1729]/70"
      data-testid="section-features"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow mb-4 font-code text-[11px] uppercase text-[#b86bff]">Features</p>
          <h2 className="section-title font-display text-white" data-testid="heading-features">
            Everything you need to
            <br />
            <span className="text-[#8cf2b4]">break your own app.</span>
          </h2>
          <p className="mt-5 text-[16px] leading-7 text-slate-400">
            Record real requests, shape the response, and flip whole scenarios on and off. Test every error, delay, and
            edge case without touching the backend
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuresItems.map(({ title, description, icon: Icon, color, iconBackground }) => (
            <article
              key={title}
              className="rounded-xl border border-white/09 bg-[#101d31] p-5 transition-colors hover:border-white/15"
              data-testid={`card-feature-${title.toLowerCase().replaceAll(' ', '-')}`}
            >
              <span className={`mb-7 grid h-10 w-10 place-items-center rounded-lg ${iconBackground} ${color}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
