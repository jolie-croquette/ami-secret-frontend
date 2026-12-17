import type { Translation } from '../../types';
import type fr from '../fr/landing';

const landing: Translation<typeof fr> = {
  hero: {
    title: 'Organize your gift exchange online, for free.',
    body: 'Draw names online, set exclusions and let everyone fill in a wish list. Participants join with a link and their first name, no account needed. Free, with no ads.',
    ctaSignup: 'Start an exchange',
    ctaGames: 'Open my games',
    ctaCode: 'I got a code',
  },
  timeline: {
    title: 'How it works',
    occasions:
      'For a family Christmas, an office party, Valentine’s Day, a camp or a group of friends.',
    steps: {
      create: {
        date: '1. Create the exchange',
        text: 'Name your exchange, pick the date and budget, then share the invite link.',
      },
      fill: {
        date: '2. Everyone joins',
        text: 'Participants enter their first name, fill in their wish list and note what they don’t like. You add exclusions, such as couples.',
      },
      draw: {
        date: '3. Draw names',
        text: 'Everyone privately sees who they’re giving a gift to, and can message that person anonymously.',
      },
      day: {
        date: '4. Gift day',
        text: 'A reminder goes out on the day. After the reveal, everyone can share an image of their Secret Santa match.',
      },
    },
  },
  tour: {
    title: 'No app to download. It all works from a link.',
    shots: {
      dashboard: {
        alt: 'The list of your current games',
        caption: 'All your exchanges in one place: family, friends, work.',
      },
      lobby: {
        alt: 'The person you’re spoiling and what they like',
        caption: 'The likes and wish list of the person you drew.',
      },
      chat: {
        alt: 'Anonymous messages between players',
        caption: 'Anonymous messages, so you can ask questions without giving yourself away.',
      },
    },
  },
  formulas: {
    title: 'A format for every occasion',
    body: 'Every format is free. Your group sets the gift budget.',
    colName: 'Format',
    colHow: 'How it works',
    items: {
      once: {
        name: 'One exchange, one time',
        rythme: 'One gift each, on the day you pick',
        note: 'Christmas, an office party, a birthday.',
      },
      weeks: {
        name: 'Several weeks',
        rythme: 'A small gift every week, for as long as you want',
        note: 'Ideal for camps: kids draw with a printed ticket and its QR code, no email needed.',
      },
      monthly: {
        name: 'Ongoing group',
        rythme: 'A new draw every month, automatically',
        note: 'A small mission each month. New people can join along the way.',
      },
      custom: {
        name: 'Your format',
        rythme: 'You pick how long it runs and when reminders go out',
        note: 'For exchanges that don’t fit the usual mold.',
      },
    },
  },
  features: {
    title: 'Everything you need for a successful exchange',
    items: {
      rules: {
        title: 'Exclusions',
        text: 'Choose who shouldn’t draw each other, such as couples or roommates. When you redraw, nobody gets the same person twice.',
      },
      wishes: {
        title: 'Wish lists',
        text: 'Everyone notes what they like, what they don’t and any allergies, with links to the gifts they want.',
      },
      hints: {
        title: 'Anonymous messages',
        text: 'Message the person you drew and read their replies, without ever revealing your name.',
      },
      reminders: {
        title: 'Reminders',
        text: 'The draw, new messages and gift day arrive as notifications.',
      },
    },
    privacy:
      'Your data stays private. It’s never sold, and you can ask us to delete it at any time, as Québec’s Law 25 provides.',
  },
  finalCta: {
    title: 'Set up your gift exchange in minutes.',
  },
  newName: {
    back: 'Back',
    title: 'Ami Secret is now called Kidonne',
    intro:
      'We changed our name and our look, but it’s still us. Same team, same site, same account. If you already played on Ami Secret, there’s nothing to do: everything is still there.',
    changesTitle: 'What changes',
    changes: {
      name: 'The name: Kidonne, instead of Ami Secret.',
      look: 'The whole look, brighter and easier to read on your phone.',
      avatar: 'A profile photo, if you want one. It always stays hidden in anonymous messages.',
      wishlist: 'A gift list with links and details, like size or colour.',
      create: 'Creating an exchange is simpler. All the draw rules are still there.',
    },
    sameTitle: 'What stays the same',
    same: {
      people: 'The same people, in Quebec.',
      address: 'The same address: amisecret.xyz.',
      account: 'Your account, your password, your exchanges and your messages.',
      free: 'It’s still free.',
    },
    whyTitle: 'Why a new name?',
    why:
      '“Ami secret” (secret friend) is just one kind of exchange. People also use it for Valentine’s Day at the office, family parties, camps and groups that draw names every month. Kidonne works for every occasion.',
  },
  valentine: {
    kicker: 'Valentine’s Day at the office',
    title: 'A Secret Santa for Valentine’s Day at the office.',
    body: 'Each coworker secretly draws someone and leaves them a small treat on February 14. No romance, just appreciation. It’s ready in two minutes.',
    cta: 'Set up my office exchange',
    ctaCode: 'I have a code',
    free: 'Free. Coworkers can play with just their first name.',
    slip: { name: 'Mathieu', likes: 'Black coffee, plants', avoid: 'Chocolate', budget: '$10' },
    how: {
      title: 'How it works',
      create: { title: 'You create the game', text: 'Pick “Valentine’s Day at the office”: a suggested $10 budget and a reminder two days before.' },
      draw: { title: 'You draw names in early February', text: 'Share the link in your team channel. Everyone draws someone, in secret.' },
      give: { title: 'On the 14th, the treats come out', text: 'A small gift on the desk, then you reveal who had whom. Everyone can share their reveal.' },
    },
    ideas: {
      title: 'Ideas under $10',
      intro: 'Small, personal and easy to leave on a desk.',
      list: {
        coffee: 'Their favourite coffee, with a note',
        plant: 'A small succulent for their desk',
        note: 'A card about what you enjoy about working with them',
        snack: 'Their favourite snack (check allergies on their list)',
        desk: 'A desk gadget: a fun pen, silly sticky notes, a mug',
        playlist: 'A playlist made for them, with a QR code',
      },
    },
    faq: {
      title: 'Questions',
      awkward: { q: 'Isn’t Valentine’s Day at the office awkward?', a: 'It’s about appreciation between coworkers, not romance. The draw is anonymous, and the organizer can keep certain pairs from drawing each other.' },
      cost: { q: 'How much does it cost?', a: 'Kidonne is free. You suggest a budget, and Kidonne never asks anyone to pay.' },
      account: { q: 'Do my coworkers need an account?', a: 'No. With the link, a first name is enough. Anyone can add an email later.' },
      when: { q: 'When should we draw names?', a: 'Around early February, so everyone has a week or two.' },
      remote: { q: 'What if the team works remotely?', a: 'It still works: a gift card, a delivery or a note. Anonymous messages let you ask for an address without giving yourself away.' },
    },
  },
};

export default landing;
