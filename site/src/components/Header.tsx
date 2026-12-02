import Logo from './Logo';
import GetExtensionButton from './GetExtensionButton';
import GithubButton from './GithubButton';
import { scrollTo } from '@/util';

const navItems = [
  {
    title: 'Features',
    linkTo: 'features',
  },
  {
    title: 'How it works',
    linkTo: 'workflow',
  },
  {
    title: 'Compatibility',
    linkTo: 'compatibility',
  },
  {
    title: 'Open source',
    linkTo: 'open-source',
  },
];
export default function Header() {
  return (
    <header className="glass-nav sticky top-0 z-30 border-b border-white/08">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 lg:px-8">
        <button type="button" onClick={() => scrollTo('top')} aria-label="Go to top" data-testid="button-go-top">
          <Logo compact={false} />
        </button>
        <nav className="hidden items-center gap-8 text-[13px] text-slate-400 md:flex" aria-label="Primary navigation">
          {navItems.map(({ title, linkTo }) => (
            <button
              type="button"
              onClick={() => scrollTo(linkTo)}
              className="transition hover:text-white cursor-pointer"
              key={`nav-item-${title}`}
            >
              {title}
            </button>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <GithubButton label="Source" />

          <GetExtensionButton label="Install extension" />
        </div>
      </div>
    </header>
  );
}
