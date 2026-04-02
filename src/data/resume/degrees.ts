export interface Degree {
  school: string;
  degree: string;
  link: string;
  year: number;
}

const degrees: Degree[] = [
  {
    school: 'Google',
    degree: 'Google Data Analytics Professional Certificate',
    link: 'https://grow.google/certificates/data-analytics/',
    year: 2023,
  },
  {
    school: 'University (Computer Science)',
    degree: 'B.S. Computer Science',
    link: '#',
    year: 2018,
  },
];

export default degrees;
