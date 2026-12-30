// Edit your details here. Anything left empty is hidden on the site.
export const profile = {
  name: 'Hemant',
  role: 'Full Stack Developer',
  email: '', // needed for the contact form
  location: '',
  resumeUrl: '', // e.g. put resume.pdf in /public and use '/resume.pdf'
  github: 'https://github.com/RAAK-SHAS',
  linkedin: '',
  twitter: '',
};

export interface TimelineItem {
  id: string;
  type: 'work' | 'education' | 'award';
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
}

export const timeline: TimelineItem[] = [];
export const certifications: { name: string; color: string }[] = [];
export const stats: { value: string; label: string; gradient: string }[] = [];
