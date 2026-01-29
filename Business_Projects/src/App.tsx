import { useState } from 'react';
import { Job } from './types/job';
import { initialJobs } from './data/jobs';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { JobDetails } from './pages/JobDetails';
import { JobPostingForm } from './pages/JobPostingForm';

type Page = 'home' | 'details' | 'post';

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showApplyModal, setShowApplyModal] = useState(false);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setCurrentPage('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApply = (job: Job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handlePostJob = (jobData: Omit<Job, 'id' | 'postedAt'>) => {
    const newJob: Job = {
      ...jobData,
      id: Date.now().toString(),
      postedAt: new Date().toISOString().split('T')[0],
    };
    setJobs((prev) => [newJob, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="min-h-[calc(100vh-200px)]">
        {currentPage === 'home' && (
          <HomePage jobs={jobs} onViewDetails={handleViewDetails} />
        )}

        {currentPage === 'details' && selectedJob && (
          <JobDetails
            job={selectedJob}
            onBack={() => handleNavigate('home')}
            onApply={handleApply}
          />
        )}

        {currentPage === 'post' && (
          <JobPostingForm
            onSubmit={handlePostJob}
            onCancel={() => handleNavigate('home')}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Apply Modal */}
      {showApplyModal && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">Apply for Position</h2>
                <p className="mt-1 text-sm text-slate-400">
                  {selectedJob.title} at {selectedJob.company}
                </p>
              </div>
              <button
                onClick={() => setShowApplyModal(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setShowApplyModal(false); }}>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Resume/CV Link
                </label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-300">
                  Cover Letter (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us why you're interested in this role..."
                  className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="flex-1 rounded-xl border border-slate-700 py-2.5 text-sm font-semibold text-white transition hover:border-slate-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
