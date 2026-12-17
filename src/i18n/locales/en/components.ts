import type { Translation } from '../../types';
import type fr from '../fr/components';

const components: Translation<typeof fr> = {
  tutorial: {
    dialogLabel: 'Kidonne tutorial',
    skipLabel: 'Skip the tutorial',
    steps: {
      welcome: {
        title: 'Welcome aboard!',
        body: [
          'Your dashboard brings all your gift exchanges together in one place.',
          'Join a game with the 6-letter code from the organizer, or start your own.',
        ],
      },
      friend: {
        title: 'Your secret friend',
        body: [
          'Once names are drawn, find out who you’re giving gifts to. Shh, it’s a secret!',
          'Fill in your preferences (likes, allergies, wishlist) to help your own secret friend.',
        ],
      },
      messages: {
        title: 'Messages and photos',
        body: [
          'Send anonymous messages to your secret friend right inside the game.',
          'Share a photo when you get a gift so the whole group can enjoy it!',
        ],
      },
      install: {
        title: 'Get the app!',
        body: [
          'Add Kidonne to your home screen so it opens like a regular app and you get notifications.',
        ],
      },
    },
    installCta: 'Install the app',
    back: 'Back',
    skip: 'Skip',
    next: 'Next',
    done: 'Let’s go!',
  },
  completeProfile: {
    title: 'Complete your profile',
    intro:
      'Players now show up in games by their <strong>nickname</strong> (or first name). So everyone recognizes you and your games display properly, we now need your first and last name.',
    onceOnly: 'This step is required, and we’ll only ask you once.',
    firstName: 'First name',
    firstNamePlaceholder: 'Your first name',
    lastName: 'Last name',
    lastNamePlaceholder: 'Your last name',
    campName: 'Nickname (optional)',
    campNamePlaceholder: 'e.g. Beaver',
    campNameHint: 'If you add one, it’s what other players will see in your games.',
    firstNameRequired: 'First name is required.',
    lastNameRequired: 'Last name is required.',
    saveError: 'We couldn’t save your changes. Please try again.',
    submit: 'Save and continue',
  },
  avatar: {
    title: 'My profile photo',
    intro: 'It shows next to your name in your exchanges. Never in anonymous messages.',
    close: 'Close',
    previewLabel: 'Preview: drag to position the photo, or use the arrow keys',
    zoomOut: 'Zoom out',
    zoom: 'Zoom',
    zoomIn: 'Zoom in',
    dragHint: 'Drag the photo to position it in the circle.',
    other: 'Another photo',
    save: 'Save',
    choose: 'Choose a photo',
    formats: 'JPEG, PNG or WebP',
    remove: 'Remove my photo',
    badType: 'Choose a JPEG, PNG or WebP photo.',
    tooBig: 'This photo is too large (15 MB max).',
    unreadable: 'We couldn’t read this image.',
    cropUnsupported: 'Cropping isn’t supported in this browser.',
    saveError: 'We couldn’t upload your photo.',
    removeError: 'We couldn’t remove your photo.',
  },
  slip: {
    drew: 'You drew',
    likes: 'Likes',
    avoid: 'Avoid',
    budget: 'Budget',
    sampleLikes: 'Knitting, chai tea',
    sampleAvoid: 'Perfume',
    sampleBudget: '$50',
  },
  wishlist: {

    titlePlaceholder: 'Gift idea (e.g. a coffee mug)',
    titleLabel: 'Idea {{n}}',
    remove: 'Remove',
    urlPlaceholder: 'Link (optional)',
    urlLabel: 'Link for idea {{n}}',
    pricePlaceholder: 'Approx. price (e.g. ~$25)',
    priceLabel: 'Price for idea {{n}}',
    notePlaceholder: 'Detail (size, colour, “no pom-pom”…)',
    noteLabel: 'Detail for idea {{n}}',
    badLink: 'The link must start with https:// (copy it from the address bar).',
    add: 'Add an idea',

  },
};

export default components;
