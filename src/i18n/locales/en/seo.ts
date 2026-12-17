import type { Translation } from '../../types';
import type fr from '../fr/seo';

const seo: Translation<typeof fr> = {
  ogLocale: 'en_CA',
  ogImageAlt: 'Kidonne: the anonymous gift exchange app',
  home: {
    title: 'Kidonne: Free Secret Santa Generator for Friends, Family & Work',
    description:
      'Kidonne draws names for your gift exchange online. Exclusions, wish lists, anonymous messages and reminders. Free, no ads, no account required.',
    ogTitle: 'Kidonne: organize your gift exchange online',
    ogDescription:
      'Draw names online, with exclusions, wish lists and anonymous messages. Free, with no ads.',
  },
  login: {
    title: 'Log in or sign up | Kidonne',
    description: 'Log in or create your Kidonne account to start or join a gift exchange.',
  },
  terms: {
    title: 'Terms of Use | Kidonne',
    description: 'The terms of use for the Kidonne gift exchange app.',
  },
  privacy: {
    title: 'Privacy Policy | Kidonne',
    description: 'How Kidonne collects, uses and protects your personal information.',
  },
  newName: {
    title: 'Ami Secret is now Kidonne',
    description: 'Ami Secret is now called Kidonne. What changes, and everything that stays the same.',
  },
  valentine: {
    title: 'Valentine’s Day at the office: an anonymous coworker exchange | Kidonne',
    description:
      'Run a Secret Santa–style Valentine’s Day at the office: anonymous draw, $10 budget, gift ideas and reminders. Free, ready in 2 minutes, no account needed for coworkers.',
  },
  app: {
    title: 'Kidonne',
  },
};

export default seo;
