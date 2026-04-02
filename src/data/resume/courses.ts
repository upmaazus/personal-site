export interface Course {
  title: string;
  number: string;
  link: string;
  university: string;
}

const courses: Course[] = [
  {
    title: 'Foundations: Data, Data, Everywhere',
    number: 'Course 1',
    link: 'https://www.coursera.org/learn/foundations-data',
    university: 'Google',
  },
  {
    title: 'Ask Questions to Make Data-Driven Decisions',
    number: 'Course 2',
    link: 'https://www.coursera.org/learn/ask-questions-make-decisions',
    university: 'Google',
  },
  {
    title: 'Prepare Data for Exploration',
    number: 'Course 3',
    link: 'https://www.coursera.org/learn/data-preparation',
    university: 'Google',
  },
  {
    title: 'Process Data from Dirty to Clean',
    number: 'Course 4',
    link: 'https://www.coursera.org/learn/process-data',
    university: 'Google',
  },
  {
    title: 'Analyze Data to Answer Questions',
    number: 'Course 5',
    link: 'https://www.coursera.org/learn/analyze-data',
    university: 'Google',
  },
  {
    title: 'Share Data Through the Art of Visualization',
    number: 'Course 6',
    link: 'https://www.coursera.org/learn/visualize-data',
    university: 'Google',
  },
  {
    title: 'Data Analysis with R Programming',
    number: 'Course 7',
    link: 'https://www.coursera.org/learn/data-analysis-r',
    university: 'Google',
  },
  {
    title: 'Google Data Analytics Capstone',
    number: 'Course 8',
    link: 'https://www.coursera.org/learn/google-data-analytics-capstone',
    university: 'Google',
  },
];

export default courses;
