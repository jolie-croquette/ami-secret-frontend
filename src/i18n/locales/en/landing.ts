import type { Translation } from '../../types';
import type fr from '../fr/landing';

const landing: Translation<typeof fr> = {
  hero: {
    title: 'No more drawing names from a toque.',
    body: 'Kidonne runs the draw for your gift exchange, whatever the occasion, keeps every name secret and sends reminders right up to the big day. Free, ad-free, in English and French.',
    ctaSignup: 'Start an exchange',
    ctaGames: 'Open my games',
    ctaCode: 'I got a code',
  },
  timeline: {
    title: 'A gift exchange, from the invite to the big day.',
    occasions:
      'It works for Christmas, a birthday, Valentine’s Day, an office party, a summer camp or a crew that swaps gifts all year long.',
    steps: {
      create: {
        date: 'February 2',
        text: 'You create the game “Office Valentine’s” and send the link to the team.',
      },
      fill: {
        date: 'February 4',
        text: 'Everyone has filled in what they like and what to avoid. You note that Julie and Marc shouldn’t draw each other.',
      },
      draw: {
        date: 'February 6',
        text: 'You run the draw. Everyone gets a notification and finds out their name when they open the game.',
      },
      day: {
        date: 'February 14',
        text: 'A reminder on the day, then the exchange at the team lunch. The gift photos stay in the game.',
      },
    },
  },
  tour: {
    title: 'Works on any phone, nothing to download.',
    shots: {
      dashboard: { alt: 'The list of your current games', caption: 'All your games in one place.' },
      lobby: { alt: 'The person you’re spoiling and what they like', caption: 'The name you drew, with what they like.' },
      chat: { alt: 'Anonymous messages between players', caption: 'Hints, without saying who you are.' },
    },
  },
  formulas: {
    title: 'A ready-made formula, or your own.',
    body: 'Every formula is free. Your crew decides the gift budget.',
    colName: 'Formula',
    colHow: 'How it works',
    items: {
      once: {
        name: 'One exchange, one time',
        rythme: 'One gift each, on the day you choose',
        note: 'Family Christmas, a birthday, Valentine’s Day, an office party.',
      },
      weeks: {
        name: 'Several weeks',
        rythme: 'A small gift every week, for as many weeks as you like',
        note: 'Made for summer camps and counsellor teams.',
      },
      monthly: {
        name: 'Ongoing group',
        rythme: 'A new draw every month',
        note: 'With a different little mission each month.',
      },
      custom: {
        name: 'Your formula',
        rythme: 'You set the length, the reminders and the pace',
        note: 'For everything that doesn’t fit the others.',
      },
    },
  },
  features: {
    title: 'What the hat couldn’t do.',
    items: {
      rules: {
        title: 'The draw follows your rules',
        text: 'Couples and roommates don’t draw each other, and nobody gets the same person as last time.',
      },
      wishes: {
        title: 'Everyone writes what they want',
        text: 'What they like, what to avoid, allergies and a wishlist with links.',
      },
      hints: {
        title: 'Hints without giving yourself away',
        text: 'You write to the person you’re spoiling, they write back, and your name never shows up.',
      },
      reminders: {
        title: 'Reminders take care of themselves',
        text: 'The draw, new messages and gift day, right on your phone.',
      },
    },
    privacy:
      'We don’t sell your personal information. You can ask for it to be deleted at any time, as Québec’s Law 25 provides.',
  },
  finalCta: {
    title: 'Is your crew ready for the draw?',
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
