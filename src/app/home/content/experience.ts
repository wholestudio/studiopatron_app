import type { MediaImage } from '@/shared/types/media';

export type ExperienceMediaSlide = {
  id: string;
  label: string;
  image: MediaImage;
  mediaSrc: string;
  mediaKind: 'gif' | 'video';
};

export type ExperienceContent = {
  title: string;
  subtitle: string;
  slides: ExperienceMediaSlide[];
};

export const experienceContent: ExperienceContent = {
  title: 'Experience Your Space Before It Exists.',
  subtitle:
    'OUR HYPER-REALISTIC 3D RENDERS LET YOU WALK THROUGH YOUR SPACE BEFORE WE EVEN START EXECUTION.',
  slides: [
    {
      id: 'experience-1',
      label: 'Walkthrough render one',
      mediaSrc: '/videos/Experience-1.gif',
      mediaKind: 'gif',
      image: {
        src: '/videos/img-1.jpg',
        alt: '3D interior walkthrough — scene one',
        width: 1443,
        height: 777,
      },
    },
    {
      id: 'experience-2',
      label: 'Walkthrough render two',
      mediaSrc: '/videos/Experience-2.gif',
      mediaKind: 'gif',
      image: {
        src: '/videos/img-2.jpg',
        alt: '3D interior walkthrough — scene two',
        width: 1443,
        height: 777,
      },
    },
    {
      id: 'experience-3',
      label: 'Walkthrough render three',
      mediaSrc: '/videos/Experience-1.gif',
      mediaKind: 'gif',
      image: {
        src: '/videos/img-3.png',
        alt: '3D interior walkthrough — scene three',
        width: 1443,
        height: 777,
      },
    },
  ],
};
