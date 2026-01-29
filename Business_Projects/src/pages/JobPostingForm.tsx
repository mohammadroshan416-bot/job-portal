import { useState } from 'react';
import { Job } from '../types/job';
import { categories, jobTypes, experienceLevels } from '../data/jobs';

interface JobPostingFormProps {
  onSubmit: (job: Omit<Job, 'id' | 'postedAt'>) => void;
  onCancel: () => void;
}

export function JobPostingForm({ onSubmit, onCancel }: JobPostingFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time' as Job['type'],
    posterType: '' as Job['posterType'] | '',
    salaryType: 'range' as 'range' | 'competitive' | 'undisclosed',
    salaryMin: '',
    salaryMax: '',
    salaryPeriod: '/year' as '/year' | '/month' | '/hour',
    experience: '',
    category: '',
    description: '',
    responsibilities: [''],
    requirements: [''],
    benefits: [''],
    tags: '',
    deadline: '',
    featured: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleListItemChange = (
    field: 'responsibilities' | 'requirements' | 'benefits',
    index: number,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }));
  };

  const addListItem = (field: 'responsibilities' | 'requirements' | 'benefits') => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ''],
    }));
  };

  const removeListItem = (field: 'responsibilities' | 'requirements' | 'benefits', index: number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Job title is required';
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.posterType) newErrors.posterType = 'Please select who you are posting as';
    if (formData.salaryType === 'range' && (!formData.salaryMin.trim() || !formData.salaryMax.trim())) {
      newErrors.salary = 'Salary range is required';
    }
    if (!formData.experience) newErrors.experience = 'Experience level is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description.trim()) newErrors.description = 'Job description is required';
    if (!formData.deadline) newErrors.deadline = 'Application deadline is required';
    if (formData.responsibilities.filter((r) => r.trim()).length === 0)
      newErrors.responsibilities = 'At least one responsibility is required';
    if (formData.requirements.filter((r) => r.trim()).length === 0)
      newErrors.requirements = 'At least one requirement is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Build salary string based on type
    let salaryString = '';
    if (formData.salaryType === 'range') {
      salaryString = `$${formData.salaryMin} - $${formData.salaryMax}${formData.salaryPeriod}`;
    } else if (formData.salaryType === 'competitive') {
      salaryString = 'Competitive';
    } else {
      salaryString = 'Not Disclosed';
    }

    const job: Omit<Job, 'id' | 'postedAt'> = {
      title: formData.title.trim(),
      company: formData.company.trim(),
      location: formData.location.trim(),
      type: formData.type,
      posterType: formData.posterType as Job['posterType'],
      salary: salaryString,
      experience: formData.experience,
      category: formData.category,
      description: formData.description.trim(),
      responsibilities: formData.responsibilities.filter((r) => r.trim()),
      requirements: formData.requirements.filter((r) => r.trim()),
      benefits: formData.benefits.filter((b) => b.trim()),
      tags: formData.tags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      deadline: formData.deadline,
      featured: formData.featured,
    };

    onSubmit(job);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
          <svg className="h-8 w-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="mt-6 text-2xl font-bold text-white">Job Posted Successfully!</h1>
        <p className="mt-3 text-slate-400">
          Your job listing has been submitted and is now live on the job board.
        </p>
        <button
          onClick={onCancel}
          className="mt-8 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          View All Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onCancel}
          className="mb-4 flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Jobs
        </button>
        <h1 className="text-3xl font-bold text-white">Post a New Job</h1>
        <p className="mt-2 text-slate-400">Fill out the form below to create a new job listing.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Identify Yourself */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Identify Yourself</h2>
          
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              I am posting as a: <span className="text-red-400">*</span>
            </label>
            <select
              name="posterType"
              value={formData.posterType}
              onChange={handleInputChange}
              className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white focus:outline-none focus:ring-1 ${
                errors.posterType
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
              }`}
            >
              <option value="">Select your role</option>
              <option value="Direct Employer">Direct Employer (e.g., Hiring for my own company)</option>
              <option value="Freelancer / Individual">Freelancer / Individual (e.g., Hiring a partner or assistant)</option>
              <option value="Recruitment Agency">Recruitment Agency (Hiring for a client)</option>
            </select>
            {errors.posterType && <p className="mt-1 text-sm text-red-400">{errors.posterType}</p>}
          </div>
        </section>

        {/* Basic Information */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Basic Information</h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Job Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Senior Frontend Engineer"
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                  errors.title
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              />
              {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Company Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleInputChange}
                placeholder="e.g., TechCorp Inc."
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                  errors.company
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              />
              {errors.company && <p className="mt-1 text-sm text-red-400">{errors.company}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Location <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g., San Francisco, CA or Remote"
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                  errors.location
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              />
              {errors.location && <p className="mt-1 text-sm text-red-400">{errors.location}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Job Type <span className="text-red-400">*</span>
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Experience Level <span className="text-red-400">*</span>
              </label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white focus:outline-none focus:ring-1 ${
                  errors.experience
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              >
                <option value="">Select experience level</option>
                {experienceLevels.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
              {errors.experience && <p className="mt-1 text-sm text-red-400">{errors.experience}</p>}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Category <span className="text-red-400">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white focus:outline-none focus:ring-1 ${
                  errors.category
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && <p className="mt-1 text-sm text-red-400">{errors.category}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Application Deadline <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white focus:outline-none focus:ring-1 ${
                  errors.deadline
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                    : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                }`}
              />
              {errors.deadline && <p className="mt-1 text-sm text-red-400">{errors.deadline}</p>}
            </div>
          </div>
        </section>

        {/* Salary Information */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Salary Information</h2>

          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Salary Type <span className="text-red-400">*</span>
              </label>
              <div className="flex flex-wrap gap-3">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="salaryType"
                    value="range"
                    checked={formData.salaryType === 'range'}
                    onChange={handleInputChange}
                    className="h-4 w-4 border-slate-700 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900"
                  />
                  <span className="text-sm text-slate-300">Salary Range</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="salaryType"
                    value="competitive"
                    checked={formData.salaryType === 'competitive'}
                    onChange={handleInputChange}
                    className="h-4 w-4 border-slate-700 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900"
                  />
                  <span className="text-sm text-slate-300">Competitive</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="salaryType"
                    value="undisclosed"
                    checked={formData.salaryType === 'undisclosed'}
                    onChange={handleInputChange}
                    className="h-4 w-4 border-slate-700 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900"
                  />
                  <span className="text-sm text-slate-300">Not Disclosed</span>
                </label>
              </div>
            </div>

            {formData.salaryType === 'range' && (
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Minimum <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="salaryMin"
                    value={formData.salaryMin}
                    onChange={handleInputChange}
                    placeholder="50,000"
                    className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                      errors.salary
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                    }`}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Maximum <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="salaryMax"
                    value={formData.salaryMax}
                    onChange={handleInputChange}
                    placeholder="80,000"
                    className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                      errors.salary
                        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                        : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
                    }`}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Period <span className="text-red-400">*</span>
                  </label>
                  <select
                    name="salaryPeriod"
                    value={formData.salaryPeriod}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  >
                    <option value="/year">/year</option>
                    <option value="/month">/month</option>
                    <option value="/hour">/hour</option>
                  </select>
                </div>
              </div>
            )}
            {errors.salary && <p className="text-sm text-red-400">{errors.salary}</p>}
          </div>
        </section>

        {/* Job Description */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Job Description</h2>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={5}
              placeholder="Provide a detailed description of the role..."
              className={`w-full rounded-lg border bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 ${
                errors.description
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
                  : 'border-slate-700 focus:border-sky-500 focus:ring-sky-500'
              }`}
            />
            {errors.description && <p className="mt-1 text-sm text-red-400">{errors.description}</p>}
          </div>
        </section>

        {/* Responsibilities */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">
            Responsibilities <span className="text-red-400">*</span>
          </h2>
          {errors.responsibilities && (
            <p className="mb-4 text-sm text-red-400">{errors.responsibilities}</p>
          )}

          <div className="space-y-3">
            {formData.responsibilities.map((item, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleListItemChange('responsibilities', index, e.target.value)}
                  placeholder="Enter a responsibility..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                {formData.responsibilities.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeListItem('responsibilities', index)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => addListItem('responsibilities')}
            className="mt-4 flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Responsibility
          </button>
        </section>

        {/* Requirements */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">
            Requirements <span className="text-red-400">*</span>
          </h2>
          {errors.requirements && <p className="mb-4 text-sm text-red-400">{errors.requirements}</p>}

          <div className="space-y-3">
            {formData.requirements.map((item, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleListItemChange('requirements', index, e.target.value)}
                  placeholder="Enter a requirement..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                {formData.requirements.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeListItem('requirements', index)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => addListItem('requirements')}
            className="mt-4 flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Requirement
          </button>
        </section>

        {/* Benefits */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Benefits (Optional)</h2>

          <div className="space-y-3">
            {formData.benefits.map((item, index) => (
              <div key={index} className="flex gap-3">
                <input
                  type="text"
                  value={item}
                  onChange={(e) => handleListItemChange('benefits', index, e.target.value)}
                  placeholder="Enter a benefit..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
                {formData.benefits.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeListItem('benefits', index)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                  >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => addListItem('benefits')}
            className="mt-4 flex items-center gap-2 text-sm text-sky-400 transition hover:text-sky-300"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Benefit
          </button>
        </section>

        {/* Tags & Options */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h2 className="mb-6 text-lg font-semibold text-white">Additional Options</h2>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="e.g., React, TypeScript, Remote"
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
              <p className="mt-1 text-xs text-slate-500">Add relevant skills and keywords</p>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="featured"
                id="featured"
                checked={formData.featured}
                onChange={handleInputChange}
                className="h-4 w-4 rounded border-slate-700 bg-slate-800 text-sky-500 focus:ring-sky-500 focus:ring-offset-slate-900"
              />
              <label htmlFor="featured" className="text-sm text-slate-300">
                Mark as featured job (appears at the top of listings)
              </label>
            </div>
          </div>
        </section>

        {/* Submit Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-700 px-8 py-3 text-sm font-semibold text-white transition hover:border-slate-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Posting...
              </>
            ) : (
              'Post Job'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
