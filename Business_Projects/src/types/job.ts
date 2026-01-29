export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo?: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Hybrid';
  salary: string;
  experience: string;
  category: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  tags: string[];
  postedAt: string;
  deadline: string;
  featured?: boolean;
  posterType?: 'Direct Employer' | 'Freelancer / Individual' | 'Recruitment Agency';
}
