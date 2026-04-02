import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';
import { faEnvelope } from '@fortawesome/free-regular-svg-icons/faEnvelope';

export interface ContactItem {
  link: string;
  label: string;
  icon: IconDefinition;
}

const data: ContactItem[] = [
  {
    link: 'https://www.upwork.com/freelancers/~01c4fbb1c881914374',
    label: 'Upwork',
    icon: faLinkedinIn, // Placeholder — replace with custom Upwork SVG if needed
  },
  {
    link: 'https://www.linkedin.com/in/maazyousuf',
    label: 'LinkedIn',
    icon: faLinkedinIn,
  },
  {
    link: 'https://github.com/maazyousuf',
    label: 'Github',
    icon: faGithub,
  },
  {
    link: 'mailto:upmaazus@gmail.com',
    label: 'Email',
    icon: faEnvelope,
  },
];

export default data;
