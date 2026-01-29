import { useState, useMemo } from 'react';
import { Job } from '../types/job';
import { JobCard } from '../components/JobCard';
import { SearchFilters } from '../components/SearchFilters';

interface HomePageProps {
  jobs: Job[];
  onViewDetails: (job: Job) => void;
}

export function HomePage({ jobs, onViewDetails }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        !searchQuery ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesLocation =
        !locationQuery ||
        job.location.toLowerCase().includes(locationQuery.toLowerCase());

      const matchesCategory =
        !selectedCategory || job.category === selectedCategory;

      const matchesType = !selectedType || job.type === selectedType;

      return matchesSearch && matchesLocation && matchesCategory && matchesType;
    });
  }, [jobs, searchQuery, locationQuery, selectedCategory, selectedType]);

  const featuredJobs = filteredJobs.filter((job) => job.featured);
  const regularJobs = filteredJobs.filter((job) => !job.featured);

  const stats = [
    { label: 'Open Positions', value: jobs.length.toString() },
    { label: 'Companies', value: new Set(jobs.map((j) => j.company)).size.toString() },
    { label: 'Remote Jobs', value: jobs.filter((j) => j.type === 'Remote').length.toString() },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.15),_transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-6 py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
                {jobs.length} jobs available
              </span>
            </div>
            <h1 className="text-4xl font-bold leading-tight text-white md:text-5xl">
              Find Your Dream Job
              <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {' '}Today
              </span>
            </h1>
            <p className="mt-4 text-lg text-slate-400">
              Discover opportunities at top companies. Filter by role, location, and more.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-4 text-center"
              >
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-wider text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        {/* Search & Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          locationQuery={locationQuery}
          onLocationChange={setLocationQuery}
        />

        {/* Results Count */}
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing <span className="font-semibold text-white">{filteredJobs.length}</span> jobs
          </p>
        </div>

        {/* Featured Jobs */}
        {featuredJobs.length > 0 && (
          <div className="mt-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-white">
              <svg className="h-5 w-5 text-sky-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              Featured Jobs
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} onViewDetails={onViewDetails} />
              ))}
            </div>
          </div>
        )}

        {/* All Jobs */}
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-semibold text-white">
            {featuredJobs.length > 0 ? 'All Jobs' : 'Available Positions'}
          </h2>
          {regularJobs.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {regularJobs.map((job) => (
                <JobCard key={job.id} job={job} onViewDetails={onViewDetails} />
              ))}
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-12 text-center">
              <svg
                className="mx-auto h-12 w-12 text-slate-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <h3 className="mt-4 text-lg font-semibold text-white">No jobs found</h3>
              <p className="mt-2 text-sm text-slate-400">
                Try adjusting your search or filters to find what you're looking for.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
