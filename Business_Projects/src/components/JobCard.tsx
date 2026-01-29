import { Job } from '../types/job';
import { cn } from '../utils/cn';

interface JobCardProps {
  job: Job;
  onViewDetails: (job: Job) => void;
}

export function JobCard({ job, onViewDetails }: JobCardProps) {
  const daysAgo = Math.floor((Date.now() - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24));
  
  return (
    <article
      className={cn(
        'group rounded-2xl border bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-500/5',
        job.featured 
          ? 'border-sky-500/30 bg-gradient-to-br from-slate-900/80 to-sky-950/30' 
          : 'border-slate-800 hover:border-slate-600'
      )}
    >
      {job.featured && (
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1">
          <svg className="h-3 w-3 text-sky-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-medium text-sky-300">Featured</span>
        </div>
      )}
      
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
            {job.title}
          </h3>
          <p className="mt-1 text-sm text-slate-400">{job.company}</p>
        </div>
        <span className={cn(
          'shrink-0 rounded-full px-3 py-1 text-xs font-medium',
          job.type === 'Remote' && 'bg-emerald-500/10 text-emerald-300',
          job.type === 'Full-time' && 'bg-blue-500/10 text-blue-300',
          job.type === 'Part-time' && 'bg-purple-500/10 text-purple-300',
          job.type === 'Contract' && 'bg-orange-500/10 text-orange-300',
          job.type === 'Hybrid' && 'bg-cyan-500/10 text-cyan-300'
        )}>
          {job.type}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
        <div className="flex items-center gap-1.5">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>{job.location}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-emerald-300">{job.salary}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>{job.experience}</span>
        </div>
      </div>

      <p className="mt-4 line-clamp-2 text-sm text-slate-400">
        {job.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {job.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-slate-700 bg-slate-800/50 px-2.5 py-1 text-xs text-slate-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
        <span className="text-xs text-slate-500">
          Posted {daysAgo === 0 ? 'today' : daysAgo === 1 ? 'yesterday' : `${daysAgo} days ago`}
        </span>
        <button
          onClick={() => onViewDetails(job)}
          className="flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          View Details
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </article>
  );
}
