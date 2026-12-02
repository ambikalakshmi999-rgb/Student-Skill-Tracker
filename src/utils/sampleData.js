export const initialProfileData = {
  name: 'Sample notebook',
  title: 'Database lab',
  college: '',
  branch: '',
  year: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '', github: '', twitter: '', website: '', avatar: '',
  resumeName: '', resumeUrl: '',
  bio: 'Practice entries for a library checkout project. Edit the profile to make this notebook yours.',
};

export const initialSkillsData = [
  {
    id: 'sample-join', name: 'SQL joins', category: 'Database', level: 'Beginner',
    progress: 40, dateLearned: '2026-09-08',
    description: 'Joined books to loans by book ID. Next exercise: list the books nobody has borrowed.',
  },
  {
    id: 'sample-csv', name: 'Reading CSV files', category: 'Languages', level: 'Intermediate',
    progress: 65, dateLearned: '2026-09-10',
    description: 'Used Python’s csv module to read titles containing commas and skip blank lines.',
  },
];

export const initialProjectsData = [{
  id: 'sample-library', title: 'Library checkout log', status: 'In Progress',
  description: 'Imports a class reading list into SQLite. The next task is to show overdue loans.',
  technologies: ['Python', 'SQLite'], githubUrl: '', liveUrl: '', completionDate: '',
  featured: false, stars: 0,
}];

export const initialCertificationsData = [];
export const initialInternshipsData = [];
export const initialAchievementsData = [];
export const initialActivityLogData = [];
