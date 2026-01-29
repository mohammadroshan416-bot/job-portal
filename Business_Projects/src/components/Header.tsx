import { cn } from '../utils/cn';

interface HeaderProps {
  currentPage: 'home' | 'details' | 'post';
  onNavigate: (page: 'home' | 'details' | 'post') => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-3 transition hover:opacity-80"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500">
            <span className="text-base font-bold text-white">JB</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-sky-300">CareerBridge</p>
            <p className="text-sm font-semibold text-white">Job Board</p>
          </div>
        </button>

        <nav className="hidden items-center gap-6 md:flex">
          <button
            onClick={() => onNavigate('home')}
            className={cn(
              'text-sm font-medium transition',
              currentPage === 'home' ? 'text-sky-400' : 'text-slate-300 hover:text-white'
            )}
          >
            Find Jobs
          </button>
          <button
            onClick={() => onNavigate('post')}
            className={cn(
              'text-sm font-medium transition',
              currentPage === 'post' ? 'text-sky-400' : 'text-slate-300 hover:text-white'
            )}
          >
            Post a Job
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate('post')}
            className="rounded-lg bg-gradient-to-r from-sky-400 to-indigo-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Post a Job
          </button>
        </div>
      </div>
    </header>
  );
}
