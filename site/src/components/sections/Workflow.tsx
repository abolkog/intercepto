import { SignalIcon, CodeBracketIcon, RectangleGroupIcon } from '@heroicons/react/24/solid';

const workFlowItems = [
  {
    step: '01 / INSTALL',
    title: 'Add it to Chrome',
    description: 'Free, no account. Open it from the toolbar on any page.',
    icon: SignalIcon,
    color: 'text-[#c08afa]',
    iconBackground: 'bg-[#a855f7]/15',
  },
  {
    step: '02 / CAPTURE:',
    title: 'Grab a request, or start blank',
    description: 'Hit Record and use your app. Pick any request to turn into a rule.',
    icon: CodeBracketIcon,
    color: 'text-[#8cf2b4]',
    iconBackground: 'bg-[#8cf2b4]/12',
  },
  {
    step: '03 / MOCK',
    title: 'Edit, toggle, reload',
    description: 'Change the response, switch the rule on, refresh. Your app gets what you defined.',
    icon: RectangleGroupIcon,
    color: 'text-[#f5c38b]',
    iconBackground: 'bg-[#f5b97b]/12',
  },
];

export default function Workflow() {
  return (
    <section id="workflow" className="scroll-mt-20 border-y border-white/08" data-testid="section-workflow">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4 font-code text-[11px] uppercase text-[#b86bff]">How it works</p>
          <h2 className="section-title font-display text-white" data-testid="heading-workflow">
            From install to mocked response
            <br />
            <span className="text-[#8cf2b4]">in three steps.</span>
          </h2>
          <p className="mt-5 text-[16px] leading-7 text-slate-400">No server, no proxy, no config files.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {workFlowItems.map(({ step, title, description, icon: Icon, color, iconBackground }) => (
            <div
              className="purple-glow rounded-xl border border-[#a855f7]/35 bg-[#151d36] p-6"
              data-testid="card-workflow-replace"
              key={step}
            >
              <span className={`mb-10 grid h-10 w-10 place-items-center rounded-lg ${iconBackground} ${color}`}>
                <Icon className="h-5 w-5" />
              </span>
              <p className={`mb-2 font-code text-[10px] ${color}`}>{step}</p>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
